# Vipani — vipani.visprisca.com

Next.js 15 (App Router) site, deployed to Cloudflare Workers with OpenNext.

## Local development

```bash
npm install
cp .dev.vars.example .env.local   # add your RESEND_API_KEY
npm run dev                       # http://localhost:3000
```

## Cloudflare Workers

```bash
npx wrangler login
npx wrangler secret put RESEND_API_KEY   # once, the contact form needs it
npm run preview                          # build + run in the Workers runtime locally
npm run deploy                           # build + deploy
```

Non-secret settings (`RESEND_FROM_EMAIL`, `RESEND_TO_EMAIL`) live in `wrangler.jsonc` under `vars`.

> OpenNext builds are only partly supported on native Windows. If `npm run preview`/`deploy` fails on Windows,
> run them from WSL, or connect the GitHub repo to Cloudflare Workers Builds
> (build command `npx opennextjs-cloudflare build`, deploy command `npx opennextjs-cloudflare deploy`).
