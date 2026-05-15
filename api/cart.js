import { supabase } from '../lib/supabase.js';

export default async function handler(req, res) {
  const { method } = req;
  const { userId } = req.query;

  if (!userId) {
    return res.status(400).json({ error: 'User ID is required' });
  }

  try {
    switch (method) {
      case 'GET':
        // Fetch cart for user
        const { data: cartData, error: cartError } = await supabase
          .from('cart')
          .select('*')
          .eq('user_id', userId)
          .single();
        
        if (cartError && cartError.code !== 'PGRST116') throw cartError;
        return res.status(200).json(cartData || { items: [] });

      case 'POST':
        // Update or Create cart
        const { items } = req.body;
        const { data: upsertData, error: upsertError } = await supabase
          .from('cart')
          .upsert({ user_id: userId, items, updated_at: new Date() }, { onConflict: 'user_id' })
          .select();
        
        if (upsertError) throw upsertError;
        return res.status(200).json(upsertData[0]);

      default:
        res.setHeader('Allow', ['GET', 'POST']);
        return res.status(405).json({ error: `Method ${method} Not Allowed` });
    }
  } catch (error) {
    console.error(`Error in Cart API:`, error);
    return res.status(500).json({ error: 'Internal Server Error', message: error.message });
  }
}
