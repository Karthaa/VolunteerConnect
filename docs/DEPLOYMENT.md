# Deployment

Everything below runs on free plans. Steps marked **(you)** need your own account access.

## 1. Supabase (database, auth, storage) **(you)**

1. Create a project at [supabase.com](https://supabase.com) (free plan, region **Mumbai / ap-south-1**).
2. In **SQL Editor**, run `supabase/migrations/20261214000001_core_schema.sql`, then `20261214000002_storage.sql`.
   (Or with the CLI: `npx supabase link --project-ref <ref>` then `npx supabase db push`.)
3. **Authentication → URL configuration:** set Site URL to your live URL and add `https://<your-domain>/auth/callback` to redirect URLs.
4. **Authentication → Providers → Email:** keep "Confirm email" on.
5. **Project Settings → API:** copy the **Project URL** and the **anon public** key. Never copy the service-role key into this app.
6. Sign up on the live site, then make yourself admin in the SQL editor:
   ```sql
   update public.profiles set role = 'admin'
   where id = (select id from auth.users where email = 'you@example.com');
   ```

## 2. Cloudflare Workers **(you)**

Option A, from your computer:
```bash
npm ci
# .env.local must contain NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_SITE_URL
npx wrangler login
npm run deploy
```

Option B, automatic deploys from GitHub: Cloudflare dashboard → **Workers & Pages → Create → Import a repository** → choose `Karthaa/VolunteerConnect`. Build command `npx opennextjs-cloudflare build`, deploy command `npx opennextjs-cloudflare deploy`. Add the three `NEXT_PUBLIC_*` values under **Build variables** (they are compiled into the build).

Without the Supabase variables the site deploys in **demo mode** (labelled sample data, sign-up off). That is safe to publish.

## 3. Custom domain (optional) **(you)**

Workers → your worker → **Settings → Domains & Routes → Add custom domain**. Then update `NEXT_PUBLIC_SITE_URL`, the Supabase Site URL and redirect URL, and redeploy.

## 4. Staging

Create a second Supabase project and a second worker (for example `volunteer-connect-staging`) using `wrangler deploy --name volunteer-connect-staging`. Test migrations there first.

## 5. After deploying, check

- `/` loads; `/opportunities` lists; `/robots.txt` and `/sitemap.xml` respond
- Sign-up email arrives and the link returns to `/auth/callback`
- Organisation sign-up → setup → appears in `/admin/organisations`
- Verify, publish, apply, accept, open a check-in session, check in from a phone, confirm hours, open `/verify/<code>`

## Free-plan notes

- Workers free plan has a CPU-time limit per request. Public pages are static to stay well under it. If dashboards ever hit "Error 1102", the Workers paid plan ($5/month) raises the limit.
- Supabase free projects pause after a period of inactivity; open the dashboard to resume.
