import { supabase } from '../lib/supabase.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { userId, referralCode } = req.body;

  if (!userId || !referralCode) {
    return res.status(400).json({ error: 'User ID and Referral Code are required' });
  }

  try {
    // 1. Find the referrer by their code
    const { data: referrer, error: referrerError } = await supabase
      .from('users')
      .select('id, credits_usd')
      .eq('referral_code', referralCode)
      .single();

    if (referrerError || !referrer) {
      return res.status(404).json({ error: 'Invalid referral code' });
    }

    if (referrer.id === userId) {
      return res.status(400).json({ error: 'You cannot refer yourself' });
    }

    // 2. Grant credits to both parties (e.g., $5 each)
    const bonus = 5.00;

    // Update referrer
    await supabase
      .from('users')
      .update({ credits_usd: (referrer.credits_usd || 0) + bonus })
      .eq('id', referrer.id);

    // Update current user
    const { data: updatedUser, error: updateError } = await supabase
      .from('users')
      .update({ credits_usd: bonus })
      .eq('id', userId)
      .select()
      .single();

    if (updateError) throw updateError;

    return res.status(200).json({
      message: 'Referral code applied successfully!',
      bonus_granted: bonus,
      user: updatedUser
    });
  } catch (error) {
    console.error('Error in referral API:', error);
    return res.status(500).json({ error: 'Internal Server Error', message: error.message });
  }
}
