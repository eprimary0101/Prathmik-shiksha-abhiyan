# Prathmik Shiksha Abhiyan

A public NGO website and staff management portal.

## Technology
- Next.js App Router + TypeScript
- Tailwind CSS v4
- Supabase Auth + PostgreSQL + Row Level Security
- Vercel hosting

## Run locally
1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env.local`.
3. Add your Supabase project URL and anon key.
4. Run `npm install` and `npm run dev`.
5. Open http://localhost:3000.

## Configure Supabase
1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL Editor.
3. In Authentication → Users, invite/create the first staff user.
4. Copy that user's UUID and run this SQL (replace the values):

```sql
update public.profiles set full_name='NGO Administrator',role='admin',is_active=true where id='YOUR_AUTH_USER_UUID';
```

5. Add these to `.env.local` and Vercel → Project Settings → Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_CONTACT_EMAIL` (the confirmed official NGO email)
   - `NEXT_PUBLIC_SITE_URL` (optional)

Never expose a Supabase service-role key in browser code or a `NEXT_PUBLIC_*` variable. The application uses the anon key with RLS.

## Staff roles
- **admin:** all management modules and staff profiles.
- **finance:** donors, donations, expenses and financial reports.
- **educator:** student and programme records.
- **coordinator:** student, volunteer and programme records.

New users default to educator. An administrator must explicitly promote staff roles in `profiles`. Keep access limited to trusted staff and use strong passwords/MFA.

## Modules in this first release
- Public NGO information and Milaap campaign link
- Secure staff sign-in
- Dashboard overview and recorded totals
- Student register (add, view, edit)
- Volunteer register (add, view, edit)
- Donor register (add, view, edit)
- Donation register (add, view, edit)
- Programmes (add, view, edit)
- Expenses (add, view, edit)
- Financial summary and CSV export
- Role-based access enforced by Supabase Row Level Security

## Before public launch
- The official email was not included in the setup answers. Set `NEXT_PUBLIC_CONTACT_EMAIL` to the real address before launch; no address has been guessed.
- Confirm the NGO phone number, Milaap campaign and all public claims.
- Replace stock photos with approved NGO photographs. Obtain guardian consent before publishing identifiable photographs of children.
- Donations are linked to Milaap. This site does not process payments or issue tax-deductible receipts.
- Financial totals reflect records entered here, not bank balances or audited statements. Reconcile with supporting documents.
- Review privacy notices, data retention, access permissions and legal/compliance disclosures before storing real student or donor data.
- Attendance, student progress tracking, volunteer ID generation, receipts and bulk imports are further modules to add after the initial database is connected.

## Deploy to Vercel
1. Import this GitHub repository into Vercel.
2. Add Supabase environment variables and the official contact email.
3. Deploy with default Next.js settings.
4. Add your custom domain and configure DNS/HTTPS.
5. Test staff roles, RLS, backups and mobile layouts before entering live records.

Repository: https://github.com/eprimary0101/Prathmik-shiksha-abhiyan
