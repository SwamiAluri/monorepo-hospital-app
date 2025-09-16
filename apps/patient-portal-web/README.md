# Patient Portal Web (sample integrated)

This Vite + React sample has been integrated into the monorepo `apps/patient-portal-web`.

## Local dev (quick)
1. From repo root:
   - `pnpm -w install`
2. Ensure auth service is running (auth-netcore):
   - Option A: run via dotnet: `cd microservices/auth-netcore/src/AuthNetcore.API && dotnet watch run`
   - Option B: via docker-compose: `docker compose -f docker/compose.dev.yml up -d auth-netcore`
3. Start the sample app:
   - `pnpm --filter apps/patient-portal-web dev`
4. Open `http://localhost:5173` (Vite default).
5. Login using seeded credentials:
   - Admin: `admin@example.com` / `Admin@123456`
   - Patient: `patient@example.com` / `Patient@1234`

## Notes
- The app reads environment variables `VITE_AUTH_URL` and `VITE_API_URL` (see .env.local.example).
- Tokens are stored in `localStorage` for dev; in production prefer HttpOnly cookies.
