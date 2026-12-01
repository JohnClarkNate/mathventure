# Mathventure

A gamified math web app for Kindergarten to Grade 3 learners: numbers, counting, shapes and addition, in English and Filipino.

Built with React, TypeScript, Vite, Tailwind CSS and React Router. Progress is saved in the browser (localStorage); there is no backend.

## Development

Requires Node 22 or newer.

```bash
npm install
npm run dev        # start the dev server
npm run typecheck  # TypeScript check
npm test           # unit tests (Vitest)
npm run lint       # oxlint
npm run build      # production build to dist/
```

## Deployment

Deployed on Vercel as a Vite project. `vercel.json` rewrites all routes to `index.html` so client-side routes work on refresh.
