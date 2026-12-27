# Anuj Yadav — Full-stack portfolio

An interactive, responsive engineering portfolio with public GitHub and LeetCode profile APIs. Static frontend assets live in `public/`; Vercel Node.js functions in `api/` call a shared, cached and validated backend.

## Run locally (Node.js 22 recommended)

```powershell
npm test
npm run dev
```

Open http://localhost:3000. Verify /api, /api/v1/health, /api/v1/github and /api/v1/leetcode.

## Deploy on your own Vercel account

1. Extract the ZIP, then open the extracted project folder in VS Code.
2. Run:

```powershell
npm test
npx vercel@latest login
npx vercel@latest --prod
```

3. Sign in to your own account and select your personal scope. Create a new project called `anuj-yadav-portfolio` when asked. Use the current folder and the existing Vercel configuration. No API keys required.
4. Check the production URL shown by Vercel. You may select a different project name if the address is already taken.
5. In Vercel's dashboard, open the project and check Domains for the stable production address. Verify the portfolio and the four endpoints before sharing.

Optional: create a repository on your own GitHub account, push the source files, and import that repository into Vercel. This enables automatic deployments after future pushes.

## API endpoints

| Endpoint | Purpose |
| --- | --- |
| GET /api | API discovery |
| GET /api/v1/health | Health |
| GET /api/v1/github | Verified public repositories |
| GET /api/v1/leetcode | Solved problem counts |

Data sources are identified as live, cached, or verified snapshot. GitHub and LeetCode can temporarily refuse or rate-limit third-party traffic; verified fallback data is served in those cases. The site does not store private repositories, visitor data or third-party API credentials. Topic breakdowns and badge are verified snapshots.

The source is an AI-assisted implementation; review and understand the code before discussing it in interviews. Your deployment, future edits, and project configuration can be managed in your own account.
