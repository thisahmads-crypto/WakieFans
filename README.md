# WakieFans — Comments (Vite + React + Supabase)

This scaffold implements a SPA comment system with moderation:
- Visitors can submit comments (no authentication).
- Submitted comments are stored with `approved = false`.
- Admins use a server-side API to fetch pending comments and approve them.
- Public comment list shows only approved comments and updates in realtime.

Quick setup
1. Create a Supabase project: https://app.supabase.com
2. In Supabase SQL editor, run `sql/create_comments_table.sql`.
3. Get keys:
   - Project URL
   - Public (anon) API key
   - Service role key (keep secret)
4. Fill environment variables (locally copy `.env.example` -> `.env`):
   - VITE_SUPABASE_URL
   - VITE_SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY (server-only)
   - ADMIN_SECRET (server-only)
5. Install & run locally:
   - npm install
   - npm run dev
6. Deploy:
   - Frontend: Vercel or Netlify (set the Vite env vars VITE_SUPABASE_* in the platform)
   - Serverless admin functions: Deploy `api/pending.js` and `api/approve.js` to Vercel (or equivalent). Set server env vars:
     - SUPABASE_SERVICE_ROLE_KEY (service role key)
     - ADMIN_SECRET (a strong secret)
     - VITE_SUPABASE_URL (same project URL used on frontend)
7. Admin workflow:
   - Open the site, click "Admin", enter the ADMIN_SECRET, click Load.
   - Approve individual comments — once approved they will appear publicly.

Security notes
- Never put SUPABASE_SERVICE_ROLE_KEY in client-side code.
- The admin endpoints use a simple secret header for auth. For stronger security, integrate real admin authentication (Team SSO, Supabase Auth with roles, etc).

If you want, I can:
- Prepare a ZIP of the scaffold.
- Push a branch into your repo (I’ll need repo access).
- Convert serverless functions to Netlify functions if you prefer Netlify.
