import { supabase } from '../lib/supabase.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { userId, studentIdUrl } = req.body;

  if (!userId || !studentIdUrl) {
    return res.status(400).json({ error: 'User ID and Student ID URL are required' });
  }

  try {
    // 1. Update the users table with the verification details
    const { data, error } = await supabase
      .from('users')
      .update({
        student_id_url: studentIdUrl,
        is_student_verified: true, // In a real app, this might be 'pending' until manual review
        discount_percent: 10 // Grant a 10% student discount
      })
      .eq('id', userId)
      .select();

    if (error) throw error;

    return res.status(200).json({
      message: 'Student verification submitted successfully',
      user: data[0]
    });
  } catch (error) {
    console.error('Error verifying student:', error);
    return res.status(500).json({ error: 'Internal Server Error', message: error.message });
  }
}
