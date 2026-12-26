# Raymond Shiner’s project portfolio

[shiner.app](https://shiner.app) is a static React and TypeScript portfolio. The old browse.shiner.app routes point to the corresponding pages on the new domain.

## Publishing

- The public deployment inventory is [catalog/public.json](catalog/public.json). Its order determines the Featured sort. Dates use UTC calendar days of successful production updates, or the latest default-branch commit for standalone tools.
- Existing project notes, screenshots and public source links come from Supabase at build time. The build reads only shipped or archived rows. New standalone entries include their own title, public HTTPS host, type, date, summary, stack, features and details. Use an existing slug when enriching a registry row.
- The owner’s scheduled Codex check compares production domains and release dates with this inventory. Only deliberately public project metadata belongs here. Use the private exclusion list in the local workspace to opt out before publication. Mark an existing public item hidden to omit it from both sites. Hold private, client, preview, authenticated and ambiguous sites for review. Never add an internal URL, secret, or private repository reference to a commit.
- Main branch pushes trigger GitHub Actions to build and upload to Cloudflare Pages. Editing Supabase alone does not publish.
- The build writes /apps.json with a subset of current public listings. The launcher at dashboard.shiner.app consumes that feed. The personal workspace runs separately with its own authentication and storage.

## Development

Use Node 22.12 or newer. Run npm ci and npm run dev. For a production check run npm run build, install Playwright Chromium if needed, and run npm run verify-ui. To test against an installed Chrome set CHANNEL to chrome. Set BASE_URL to test a published build.

Prerendering creates a static landing page and a detail route per project. Search and view state are reflected in the URL. The public Supabase reader needs no privileged credentials.
