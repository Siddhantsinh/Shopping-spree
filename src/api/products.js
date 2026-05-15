import { supabase } from '../lib/supabase.js';

export async function fetchProducts() {
  let products = [];

  // 1. Try fetching from the serverless /api/products
  try {
    const response = await fetch('/api/products');
    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data)) {
        products = data;
      }
    }
  } catch (apiErr) {
    console.log("Local /api/products not available:", apiErr.message);
  }

  // 2. Fallback: Fetch directly from Supabase if no products fetched yet
  if (products.length === 0) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (!error && Array.isArray(data)) {
        products = data;
      }
    } catch (dbErr) {
      console.warn("Direct Supabase fetch failed:", dbErr);
    }
  }

  // 3. Secondary Fallback: External Data Source
  try {
    const res = await fetch('https://fakestoreapi.com/products');
    if (res.ok) {
      const externalData = await res.json();
      if (Array.isArray(externalData)) {
        const mappedExternal = externalData.map((item) => ({
          id: `live-${item.id}`,
          name: item.title,
          brand: item.category.toUpperCase(),
          price_usd: Math.round(item.price * 1.4),
          student_price_usd: Math.round(item.price),
          category: item.category.includes('clothing') ? 'Clothing' : 
                    item.category.includes('electronics') ? 'Appliances' : 
                    item.category.includes('jewelery') ? 'Accessories' : 'Stationery',
          image: item.image,
          description: item.description,
          stock_status: "In Stock",
          awards: [],
          best_for: ["Premium Quality", "Highly Rated"]
        }));
        products = [...products, ...mappedExternal];
      }
    }
  } catch (extErr) {
    console.warn("External data fetch failed:", extErr);
  }

  // Final Pass: Safe normalization
  return (Array.isArray(products) ? products : []).map(p => ({
    ...p,
    category: p.category === 'Pens & Pencils' ? 'Accessories' : 
              p.category === 'Notebooks & Planners' ? 'Accessories' : (p.category || 'All')
  }));
}
