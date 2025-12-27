import { createClient } from '@supabase/supabase-js';

// Replace these with YOUR actual values from Step 3
const supabaseUrl = 'https://xuopinvixxduflsujwlv.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh1b3BpbnZpeHhkdWZsc3Vqd2x2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY2Njk2NDIsImV4cCI6MjA4MjI0NTY0Mn0.2FH6CfKQBexcuAaPUY8OSMepkvvBxSSGs5zpopxUgNw';

// Create and export the Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);