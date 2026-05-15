import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://jlfveztpwzsvulwapzhj.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpsZnZlenRwd3pzdnVsd2FwemhqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU3NDgzMTgsImV4cCI6MjA5MTMyNDMxOH0.IbBB6VsgbZp-__Uy7xEgiNVMERvOAs7Pgficm2nLcW4';

console.log('Testing connection to:', supabaseUrl);

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function test() {
  try {
    console.log('Fetching products...');
    const { data, error } = await supabase.from('products').select('*').limit(1);
    if (error) {
      console.error('Supabase Error:', error);
    } else {
      console.log('Success! Data retrieved:', data);
    }
  } catch (err) {
    console.error('Network/System Error:', err.message);
  }
}

test();
