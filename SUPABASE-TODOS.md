# Supabase: Todos table & RLS setup

Run the following SQL in your Supabase project's SQL editor to create a `todos` table and set row-level security so users can only access their own tasks.

-- Create table
CREATE TABLE public.todos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  text text NOT NULL,
  completed boolean DEFAULT false NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable row level security and create policies
ALTER TABLE public.todos ENABLE ROW LEVEL SECURITY;

-- Policy: allow users to select rows that belong to them
CREATE POLICY "select_todos" ON public.todos
  FOR SELECT USING (auth.uid() = user_id);

-- Policy: allow users to insert rows that belong to them
CREATE POLICY "insert_todos" ON public.todos
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Policy: allow users to update rows that belong to them
CREATE POLICY "update_todos" ON public.todos
  FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Policy: allow users to delete rows that belong to them
CREATE POLICY "delete_todos" ON public.todos
  FOR DELETE USING (auth.uid() = user_id);

-- Notes:
# - `gen_random_uuid()` requires the `pgcrypto` extension (Supabase provides it by default).
# - If your project requires email confirmation for signups, automatic sign-in after signUp may not be possible until the user confirms their email.
# - After creating the table and policies, the app will be able to store tasks per user.
# Quick Auth checklist (Supabase dashboard)
1. Go to **Authentication → Settings** and make sure **Allow new signups** is **ON**.
2. Clear **Allowed email domains** so test addresses like `example.com` are not rejected.
3. (For testing only) You may temporarily **disable email confirmation** under Authentication → Settings → Email. Re-enable for production.
4. If signups are still rejected, check **Authentication → Logs** to see the error details.

After these changes, try creating a test user via Authentication → Users, or run the E2E script.

## SMTP & Email delivery checklist (why Gmail may not get the mail)
1. SMTP provider
   - Supabase does not send emails out-of-the-box; you must configure SMTP under **Authentication → Settings → Email**.
   - Recommended providers: **SendGrid**, **Mailgun**, **Postmark**, **Amazon SES**, or a transactional email provider. Avoid personal Gmail SMTP for production tests (Google often blocks or throttles these).
2. Required fields
   - **SMTP Host**, **Port**, **Username**, **Password** — provided by your email provider.
   - **Sender Email** and **Sender Name** must be valid; use a domain you control if possible (e.g., no generic gmail.com address).
3. Site URL / Email templates
   - Under Authentication → Settings, ensure **Site URL** is set to your app URL (e.g., http://localhost:5173 for local testing). Confirm that email templates use the correct redirect URLs.
4. DNS and deliverability
   - For custom domains, set **SPF** and **DKIM** records as provided by the email service; this improves delivery to Gmail.
   - Check the provider's suppression lists and logs — some addresses may be blocked.
5. Testing
   - Use the Supabase **Auth Logs** to inspect send attempts and errors: Authentication → Logs.
   - Send a test magic link or sign-up from the Dashboard or via `supabase.auth.signInWithOtp({ email })` to verify delivery.
6. Quick dev workaround (only for testing)
   - In the Dashboard you can create a confirmed user: **Authentication → Users → New user** and mark it as confirmed so you can bypass email flows.

If you want, I can walk you step-by-step through configuring SendGrid (or another provider) for your Supabase project and then re-run the E2E tests once emails are deliverable.
