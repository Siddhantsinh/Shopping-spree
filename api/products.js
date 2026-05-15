import { supabase } from '../lib/supabase.js';

export default async function handler(req, res) {
  const { method } = req;
  const { id } = req.query;

  try {
    switch (method) {
      case 'GET':
        // SELECT: Fetch all products or a single product by ID
        const query = supabase.from('products').select('*');
        if (id) query.eq('id', id).single();
        
        const { data: getData, error: getError } = await query;
        if (getError) throw getError;
        return res.status(200).json(getData || (id ? null : []));

      case 'POST':
        // INSERT: Create a new product
        const { data: postData, error: postError } = await supabase
          .from('products')
          .insert([req.body])
          .select();
        if (postError) throw postError;
        return res.status(201).json(postData[0]);

      case 'PUT':
        // UPDATE: Modify an existing product
        if (!id) return res.status(400).json({ error: 'Product ID is required' });
        const { data: putData, error: putError } = await supabase
          .from('products')
          .update(req.body)
          .eq('id', id)
          .select();
        if (putError) throw putError;
        return res.status(200).json(putData[0]);

      case 'DELETE':
        // DELETE: Remove a product
        if (!id) return res.status(400).json({ error: 'Product ID is required' });
        const { error: deleteError } = await supabase
          .from('products')
          .delete()
          .eq('id', id);
        if (deleteError) throw deleteError;
        return res.status(204).end();

      default:
        res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
        return res.status(405).json({ error: `Method ${method} Not Allowed` });
    }
  } catch (error) {
    console.error(`Error in ${method} /api/products:`, error);
    return res.status(500).json({ error: 'Internal Server Error', message: error.message });
  }
}
