# ESYSTEMLK client hub

The App Router pages /login, /dashboard and /admin use Firebase Authentication and Firestore. The existing MIRRA backend is separate.

## Hosting

Set NEXT_PUBLIC_HUB_PROJECT_ID, NEXT_PUBLIC_HUB_AUTH_DOMAIN, NEXT_PUBLIC_HUB_APP_ID and NEXT_PUBLIC_HUB_API_KEY in the hosting environment before building. Use the Firebase web app configuration. Never put a service account key in a client variable or the repository. Add the site domain to Firebase Authentication authorized domains. Enable Google and email/password.

The esystemlkcom database uses hub.rules. Keep the older firestore.rules file separate. Publishing a ruleset replaces the entire ruleset for the target database. Check the project and compare the remote rules before publishing changes.

## Access

An administrator has a verified Firebase email and a matching hubAdmins/{uid} document created by a trusted operator. Delete that document to revoke admin access. Users cannot write their own role. Only share invitation links with the intended email address. A signed-in customer accepts the project under the same verified email. Revoke unused invites under Overview.

The quote builder carries an editable estimate in session storage until submission or sign-out. Treat the brief as customer input. Check the scope and enter an official price with currency before sending an offer. Acceptance changes the record to Active. Only staff can publish progress.

## Local testing

Set NEXT_PUBLIC_HUB_EMULATORS=true in .env.local and restart development. Run Firebase CLI with Java 21 and start Next.js in a separate terminal.

    firebase emulators:start --only "auth,firestore" --project demo-esystemlk-hub
    npm run dev

Run node scripts/test-hub.mjs against these local emulators. It creates disposable test accounts and checks the access rules. Remove the emulator flag to use the configured web project. Production builds never select emulators.
