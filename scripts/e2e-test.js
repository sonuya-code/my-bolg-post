/*
E2E test script for Supabase-backed Todo app

- Signs up a test user
- Attempts to sign in
- Inserts a todo for that user
- Reads, updates, and deletes the todo

Run with: node scripts/e2e-test.js
*/

import { createClient } from '@supabase/supabase-js';

// Use the same values as src/lib/supabase.js
const supabaseUrl = 'https://xuopinvixxduflsujwlv.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh1b3BpbnZpeHhkdWZsc3Vqd2x2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY2Njk2NDIsImV4cCI6MjA4MjI0NTY0Mn0.2FH6CfKQBexcuAaPUY8OSMepkvvBxSSGs5zpopxUgNw';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function run() {
  try {
    const timestamp = Date.now();
    const testPassword = 'Test1234';

    // Try a few domains in case the default is rejected by the project's validation
    const domains = ['example.org', 'test.dev', 'e2e.local', 'example.com'];
    let testEmail = null;
    let signData = null;
    let signError = null;

    for (const d of domains) {
      const candidate = `e2e${timestamp}@${d}`;
      console.log('Attempting signup with:', candidate);
      const res = await supabase.auth.signUp({
        email: candidate,
        password: testPassword,
        options: { data: { name: 'E2E Tester' } },
      });
      signData = res.data;
      signError = res.error;
      if (!signError) {
        testEmail = candidate;
        break;
      }
      console.warn('Signup rejected for', candidate, '-', signError?.message || signError);
    }

    if (!testEmail) {
      console.error('All signup attempts failed. Last error:', signError?.message || signError);
      process.exit(1);
    }

    console.log('Signup response:', signData);

    console.log('Signing in...');
    const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
      email: testEmail,
      password: testPassword,
    });

    if (signInError) {
      console.warn('Sign-in failed (might require email confirmation):', signInError.message);
      console.log('Cannot proceed with DB operations until the account is confirmed. Please check email of the test user.');
      process.exit(0);
    }

    const session = signInData.session;
    const user = session.user;
    console.log('Signed in as user id:', user.id);

    // Confirm session is set
    const { data: sessionCheck } = await supabase.auth.getSession();
    if (!sessionCheck?.data?.session) {
      console.warn('Session not present — setting session explicitly');
      await supabase.auth.setSession({ access_token: session.access_token, refresh_token: session.refresh_token });
    }

    // Insert a todo
    console.log('Inserting a new todo');
    const { data: insertData, error: insertError } = await supabase
      .from('todos')
      .insert({ user_id: user.id, text: 'E2E test task', completed: false })
      .select()
      .single();

    if (insertError) throw insertError;
    console.log('Inserted todo id:', insertData.id);

    // Read todos for the user
    const { data: todosData, error: todosError } = await supabase
      .from('todos')
      .select('id, text, completed, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (todosError) throw todosError;
    console.log('User todos count:', todosData.length);

    // Update the inserted todo
    console.log('Updating todo to completed...');
    const { data: updateData, error: updateError } = await supabase
      .from('todos')
      .update({ completed: true })
      .eq('id', insertData.id)
      .select()
      .single();

    if (updateError) throw updateError;
    console.log('Updated todo completed:', updateData.completed);

    // Delete the todo
    console.log('Deleting the inserted todo...');
    const { error: deleteError } = await supabase.from('todos').delete().eq('id', insertData.id);
    if (deleteError) throw deleteError;
    console.log('Deleted todo id:', insertData.id);

    console.log('\nE2E script completed successfully.');
  } catch (err) {
    console.error('E2E script failed:', err.message || err);
    process.exit(1);
  }
}

run();
