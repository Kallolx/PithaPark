# PithaPark storefront

A static React and Vite storefront for PithaPark.

## Local development

Requirements:

- Node.js 20 or newer
- npm

Install dependencies and start the development server:

```bash
npm ci
npm run dev
```

The app is available at `http://localhost:3000`.

## Quality checks

```bash
npm run lint
npm run build
```

The production output is generated in `dist/`.

## Deploy to Vercel

1. Push this directory to a Git repository.
2. In Vercel, select **Add New > Project** and import the repository.
3. Vercel will read `vercel.json`, install with `npm ci`, run the verified
   production build, and publish `dist/`.
4. Deploy the project.

No environment variables are required by the current storefront. If a future
client-side integration needs one, prefix it with `VITE_` and configure it in
Vercel's project environment settings.

The rewrite in `vercel.json` sends unknown paths to `index.html`, keeping
client-side routes compatible with direct visits and browser refreshes.
