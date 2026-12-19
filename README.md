# PROMADE GROUP Website Rebuild

Independent React + Vite + TypeScript project for the PROMADE GROUP one-page website and quote / appointment application. The existing project above this folder was left untouched. The application keeps residential and commercial services equally visible.

## Run the local preview

This environment already has Vite and React available in the parent workspace. From this directory:

```powershell
pnpm run dev -- --host 0.0.0.0 --port 5174
```

The production bundle can be generated with:

```powershell
pnpm run build
```

The Vite production build was run successfully. This preview environment could not reach the npm registry to fetch the missing local packages, so it uses available parent-workspace Vite/React dependencies. For a standalone install when npm registry access is available, run `pnpm install --ignore-workspace` in this folder, then use the standard `vite` / `tsc` scripts and enable the Tailwind Vite plugin.

## Application behavior

- The customer flow accepts residential or commercial quote and appointment requests, space details, preferred and alternate times, and explicit contact consent.
- The browser labels estimates as preliminary and only calculates them when the company has configured a matching rule. Client submitted estimate values are never stored.
- A requested appointment remains pending review; no slot is confirmed automatically.
- Without a configured backend, the client flow is a demo. It does not store or send form submissions. The admin demo has clearly labeled fictional sample requests; its configurable examples are stored in this browser only.
- Sample property addresses, people, contact details, and request records are fictional. The home/work photography is illustrative and is not presented as PROMADE GROUP work.
- Admin routes are protected by Supabase Auth and row-level security only after backend setup. The local demo workspace is not secure and must not contain real customer information.

## Supabase setup before accepting real requests

1. Create a Supabase project owned by PROMADE GROUP.
2. Apply `supabase/migrations/202612180001_application.sql` (or use the Supabase CLI migration workflow).
3. Create the first owner account in Supabase Auth. Replace `OWNER_EMAIL_HERE` in the commented bootstrap SQL with the owner's email and run it once to insert the owner into `public.team_members`.
4. Deploy `supabase/functions/invite-team-member`. Set `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` as Supabase function secrets. The service-role secret stays server-side; never put it in this site's `.env` or browser bundle.
5. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (the public anon key is protected by the migration's RLS policies). Keep `.env.local` out of Git.
6. Confirm the actual services PROMADE GROUP offers. Add only confirmed offerings in the admin Services tab.
7. Have the company set approved estimate rules and service-area limits before showing estimates. No prices are preconfigured.
8. Configure actual team availability after it is confirmed. Availability is informational; client-selected times remain requests until team approval.
9. Configure and test the Supabase Auth email provider before inviting staff. Create the company owner first; owner bootstrap is intentionally a manual step.

## Business details shown on the site

- PROMADE GROUP · California, USA
- +1 (323) 573-0782
- promadegroup1@gmail.com
- Instagram: @promade_group

No deployment, payments, or customer messages are configured by this project.
