# Prathmik Shiksha Abhiyan

A public NGO website and staff management portal built with Next.js and Firebase.

## Technology
- Next.js App Router + TypeScript
- Tailwind CSS v4
- Firebase Authentication (email/password)
- Cloud Firestore (staff roles and NGO records)
- Firebase Admin SDK (server-side access)
- Firebase Storage SDK initialised for future document/photo uploads
- Vercel hosting

## Run locally
1. Install Node.js 22 or newer.
2. Copy `.env.example` to `.env.local`.
3. Keep the supplied Firebase web configuration values and add a Firebase service-account credential for the server.
4. Run `npm install` and `npm run dev`.
5. Open http://localhost:3000.

## Firebase Console setup
1. Open the Firebase project **eprimary-279ec**.
2. In Authentication → Sign-in method, enable **Email/Password**.
3. Create a **Cloud Firestore** database.
4. In Project settings → Service accounts, generate a private key. Keep this JSON private.
5. Put the service account in one of the following server-only environment formats:
   - `FIREBASE_SERVICE_ACCOUNT_JSON`: the complete service-account JSON as one environment variable; OR
   - `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and `FIREBASE_PRIVATE_KEY`.
6. Create the first account in Authentication → Users. Copy its UID.
7. In Firestore, create collection `staff` and a document whose document ID is exactly that UID. Add:
   - `full_name`: the staff person's name
   - `role`: `admin`
   - `is_active`: `true`
8. Set all values from `.env.example` in your local `.env.local` and in Vercel → Project Settings → Environment Variables.

The Firebase web API key and app IDs are public client configuration, not server credentials. Restrict the API key to your website domains in Google Cloud/Firebase settings. **Never commit a service-account JSON file or its private key** and never use a private key in a `NEXT_PUBLIC_*` variable.

## Firebase web config supplied for this project
The values in `.env.example` are prefilled from the Firebase web app configuration you supplied for project `eprimary-279ec`.

## Staff access roles
Create a Firestore `staff/{AUTH_UID}` document for each authorised team member. Set `is_active: true` and one of these roles:
- **admin:** all management modules.
- **finance:** donors, donations, expenses and financial reports.
- **educator:** student and programme records.
- **coordinator:** student, volunteer and programme records.

New Firebase Authentication users do not automatically receive staff access. An administrator must provision the matching `staff/{uid}` document. Session cookies are HttpOnly and checked server-side; staff access is also checked against the Firestore staff document on protected requests.

## Admin modules in this first release
- Secure Firebase email/password sign-in
- Dashboard overview and recorded totals
- Student register (add, view, edit)
- Volunteer register (add, view, edit)
- Donor register (add, view, edit)
- Donation register (add, view, edit)
- Programmes (add, view, edit)
- Expenses (add, view, edit)
- Financial summary and CSV export
- Role checks on server actions and report exports

## Firebase rules
The repository includes `firestore.rules` and `storage.rules`. They deny direct browser access by default because this first admin portal uses the privileged Firebase Admin SDK from server routes/actions. Admin SDK access bypasses client security rules. Do not loosen these rules without adding and reviewing a proper role-aware policy.

To deploy the rules with Firebase CLI, install the CLI if needed:

```bash
npm install -g firebase-tools
firebase login
firebase deploy --only firestore:rules,storage
```

The website itself is deployed to Vercel; the global Firebase CLI is only needed for Firebase project administration/rules deployment.

## Before public launch
- Set `NEXT_PUBLIC_CONTACT_EMAIL` to your real existing official NGO email; it was not included in the project setup details, so no address has been guessed.
- Confirm the NGO phone number, Milaap campaign and all public claims.
- Replace stock photos with approved NGO photographs. Obtain guardian consent before publishing identifiable photographs of children.
- Donations are linked to Milaap. This site does not process payments or issue tax-deductible receipts.
- Financial totals reflect records entered here, not bank balances or audited statements. Reconcile with supporting documents.
- Review privacy notices, data retention, access permissions and legal/compliance disclosures before storing real student or donor data.
- Storage client/server helpers are initialised, but staff-managed file upload screens are not yet implemented.
- Attendance, student progress tracking, volunteer ID generation, receipts and bulk imports are later modules.

## Deploy to Vercel
1. Import this GitHub repository into Vercel.
2. Select the Next.js framework.
3. Set Node.js to 22.x.
4. Add every required `NEXT_PUBLIC_FIREBASE_*` value and the server-only Firebase Admin credential variables.
5. Add the official contact email and public site URL.
6. Deploy, connect the custom domain and test login, staff roles, data access and backups before entering real records.

Repository: https://github.com/eprimary0101/Prathmik-shiksha-abhiyan
