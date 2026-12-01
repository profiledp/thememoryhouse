# The Memory House Studio — Royal Rajwada (Supabase connected)

## Included
- Royal Rajwada website design and animations
- Gallery page reads public portfolio images from Supabase `photos` table
- Admin uses Supabase Auth email/password
- Uploads images to public Storage bucket `photos`, then inserts metadata into `public.photos`
- Admin deletes both Storage object and database record
- Supabase setup SQL included in `supabase-setup.sql`

## Important setup before publishing
1. Confirm `supabase-client.js` contains your project's URL and anon key.
2. In Supabase Dashboard, create/confirm a Storage bucket named `photos`, set it public for image display.
3. Run `supabase-setup.sql` in the Supabase SQL Editor after reviewing existing schema and policies.
4. In Supabase Authentication, create an admin user (email + password). Admin sign-in uses this account; no password is embedded in this website.
5. Verify Storage and database policies match your security needs.
6. Upload this folder to your GitHub Pages repository root.

## Existing schema assumption
The project uses `public.photos` columns `id`, `title`, `category`, `image_url`, `created_at`, and `client_id`. If your existing table differs, adjust the insert/select statements before deployment.

## Security
The anon key is a public browser key, not a secret. RLS and Storage policies are security boundaries. Admin login is via Supabase Auth. Do not expose service-role keys in client files.

## Validation
Static syntax and archive integrity can be checked locally. Live Supabase login, upload, database permissions, and gallery rendering require a browser test against your project.
