# Certificate Web

Next.js certificate verification and record management platform.

## Language Support

- English and Simplified Chinese are supported across the public site and admin UI
- The default language follows browser language on first visit
- Manual language switching is persisted with a cookie

## Local Development

1. Copy `.env.example` to `.env.local`
2. Install dependencies with `npm install`
3. Run `npm run dev`

## Demo Admin Login

- Email: `test@test.com`
- Password: `123456`

## Docker Deployment

1. Copy `.env.example` to `.env`
2. Fill in the Supabase values in `.env` if you want production data
3. Run `docker compose up --build -d`
4. Open `http://localhost:3000`

If the Supabase values are left empty, the container will still start and the app will fall back to demo repository data.

## Supabase Setup

- Run the SQL in `supabase/migrations/202604101600_init_certificate_platform.sql`
- Seed reference data from `supabase/seed.sql`
- Configure the keys from `.env.example`
- When env vars are not set, the app falls back to demo repository data for local development
