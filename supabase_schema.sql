-- Run this script in your Supabase SQL snippet editor

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Create Products Table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  brand TEXT,
  price_usd DECIMAL(10,2),
  student_price_usd DECIMAL(10,2),
  awards JSONB, -- Array of award objects e.g. [{"name": "ISOT", "year": 2024, "badge_color": "bg-award-red"}]
  category TEXT,
  image TEXT,
  description TEXT,
  best_for TEXT[],
  stock_status TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert sample data to seed frontend catalog
INSERT INTO products (id, name, brand, price_usd, student_price_usd, awards, category, image, description, best_for, stock_status)
VALUES 
  (uuid_generate_v4(), 'Pilot Vanishing Point', 'Pilot', 150, 135, '[{"name": "ISOT Grand Prize", "year": 2025, "badge_color": "bg-award-red"}]', 'Pens & Pencils', 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?q=80&w=800&auto=format&fit=crop', 'Iconic retractable fountain pen combining precision engineering with elegant design.', '{"Long Lectures", "Note-Taking"}', 'In Stock'),
  (uuid_generate_v4(), 'Lamy 2000 Makrolon', 'Lamy', 199, 179, '[{"name": "iF Design Award", "year": 1966, "badge_color": "bg-design-black"}]', 'Pens & Pencils', 'https://images.unsplash.com/photo-1579294273574-e3fb6334a179?q=80&w=800&auto=format&fit=crop', 'A timeless masterpiece of Bauhaus design. Fiberglass and stainless steel.', '{"Designers", "Sketching"}', 'In Stock'),
  (uuid_generate_v4(), 'Midori MD Notebook', 'Midori', 18, 15, '[{"name": "Good Design", "year": 2022, "badge_color": "bg-innovation-teal"}]', 'Notebooks & Planners', 'https://images.unsplash.com/photo-1620023429381-e23fe0ef16db?q=80&w=800&auto=format&fit=crop', 'Minimalist cream paper notebook that celebrates the art of writing.', '{"Journaling", "Notes"}', 'In Stock');

-- 2. Create Users Table linked to Supabase Auth
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users,
  email TEXT UNIQUE,
  is_student_verified BOOLEAN DEFAULT FALSE,
  student_id_url TEXT,
  discount_percent INTEGER DEFAULT 0,
  referral_code TEXT UNIQUE,
  credits_usd DECIMAL(10,2) DEFAULT 0
);

-- 3. Create Orders Table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  stripe_session_id TEXT,
  items JSONB,
  total_usd DECIMAL(10,2),
  status TEXT DEFAULT 'pending', 
  created_at TIMESTAMP DEFAULT NOW()
);

-- 4. Create Cart Table for persistent shopping carts
CREATE TABLE cart (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  items JSONB DEFAULT '[]'::jsonb,
  updated_at TIMESTAMP DEFAULT NOW()
);
-- 5. Create Auth Trigger for automatic profile creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, referral_code)
  VALUES (new.id, new.email, upper(substring(md5(random()::text) from 1 for 6)));
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 6. Enable Row Level Security (RLS)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart ENABLE ROW LEVEL SECURITY;

-- Policies for products (Public Read)
CREATE POLICY "Public Read Products" ON products FOR SELECT USING (true);

-- Policies for users (Owner Read/Update)
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

-- Policies for orders (Owner Read/Create)
CREATE POLICY "Users can view own orders" ON orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own orders" ON orders FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Policies for cart (Owner Read/Write)
CREATE POLICY "Users can view own cart" ON cart FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own cart" ON cart FOR ALL USING (auth.uid() = user_id);
