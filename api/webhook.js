import Stripe from 'stripe';
import { Resend } from 'resend';
import { createClient } from '@supabase/supabase-js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const resend = new Resend(process.env.RESEND_API_KEY);

// Initialize Supabase for backend use
const supabase = createClient(
  process.env.VITE_SUPABASE_URL || '',
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY || ''
);

// Disable parsing so Stripe can safely hash the raw data block
export const config = {
  api: { bodyParser: false }
};

async function buffer(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const sig = req.headers['stripe-signature'];
  let event;

  try {
    const rawBody = await buffer(req);
    event = stripe.webhooks.constructEvent(
      rawBody,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the completion event automatically triggered when a customer buys
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const email = session.customer_details?.email;
    const amountTotal = session.amount_total / 100;

    try {
      // 1. Record the Order in Supabase if we have a user
      // We often pass the userId in the metadata during checkout creation
      const userId = session.metadata?.userId;
      const items = JSON.parse(session.metadata?.items || '[]');

      if (userId) {
        const { error: dbError } = await supabase
          .from('orders')
          .insert([{
            user_id: userId,
            stripe_session_id: session.id,
            items: items,
            total_usd: amountTotal,
            status: 'completed'
          }]);
        
        if (dbError) console.error('Supabase Order Record Error:', dbError);
      }

      // 2. Send Receipt Email
      if (email) {
        await resend.emails.send({
          from: 'Scholars Arsenal <orders@scholarsarsenal.com>',
          to: email,
          subject: 'Your Scholar\'s Arsenal Order is Confirmed! 🎓',
          html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #0f172a; color: #fff;">
              <h2 style="color: #fbbc04;">Thanks for your purchase! 🎓</h2>
              <p>Your premium student stationery has successfully fired into our dropshipping queue.</p>
              <p><strong>Order Total:</strong> $${amountTotal.toFixed(2)}</p>
              <p><strong>Order Reference:</strong> ${session.id.slice(-8)}</p>
              <br/>
              <p>Keep grinding,</p>
              <p><em>The Scholar's Arsenal Team</em></p>
            </div>
          `
        });
        console.log(`Success: Receipt deployed to ${email}`);
      }
    } catch (err) {
      console.error('Webhook processing error:', err);
    }
  }

  res.status(200).json({ received: true });
}
