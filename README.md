# new-saas-era

The **v5 test site** for Preta. A copy of `saas_nextjs` (SaaSify, Next.js 15 App Router), made on 5 Dec 2026, now its own site.

| | Old `saas_nextjs` | **new-saas-era** |
|---|---|---|
| Live at | saas-nextjs-flax.vercel.app | set on deploy (`NEXT_PUBLIC_SITE_URL`) |
| Preta loader | loader-v2 | **loader-v5.pretasystems.com** |
| Preta dashboard API | app.pretasystems.com/v2/api | **app.pretasystems.com/v5/api** |
| Backend | saas-backend on Render | **the same** saas-backend (shared with saas tan) |

The old site stays as it is, for whoever still uses it. All v5 work (edge plan, `@preta/react`, `@preta/next`) is tested here.

## Run locally
```
cp .env.example .env.local   # then fill NEXT_PUBLIC_SITE_URL
npm ci
npm run dev                  # http://localhost:3002
```

## Deploy (Netlify or Vercel)
1. Import the repo. Netlify uses `netlify.toml`, and Vercel needs nothing extra.
2. Set the env vars from `.env.example`. At least set `NEXT_PUBLIC_SITE_URL` (the deploy's own URL) and `NEXT_PUBLIC_BACKEND_URL`.
3. **Backend CORS:** add this site's URL to `ALLOWED_ORIGIN` on the Render backend (comma-separated, next to the existing sites). Without it, login, signup, contact and leads fail.
4. **Preta v5 dashboard:** register the site's domain (the host of `NEXT_PUBLIC_SITE_URL`), with the context cookie `preta_ctx` and the backend's public key for the signed context. Until then, the v5 loader's config for this domain is empty.

## Signed context key (`preta_ctx`)
The JWT in the `preta_ctx` cookie is signed by **saas-backend** (`PRETA_PRIVATE_KEY`, RS256), not by this site. The backend is shared with saas tan and saas_nextjs, so all three use the same key pair.
- `preta-public.pem` in this repo is the **public** key of the pair the live backend on Render signs with (SHA-256 of the key starts `bebf737b`; the same key is registered for the working saas tan / saas_nextjs companies). Paste it into the v5 dashboard when you register the site. It is safe to commit.
- The private key lives only in the backend's env (Render). Never put it here.
- Watch out: the local `saas-backend/.env` and `saas-backend/public.pem` hold a **different** pair (`e6a11f7d`), which Render does not use. A dashboard given that key reports "The signature does not match your public key".
- If the backend's key is ever rotated, replace `preta-public.pem` and update it in every dashboard that has these sites.

## Where Preta is wired
- `src/lib/site.js`: site URL/domain and the v5 loader + API URLs (from env).
- `src/app/layout.js`: the two loader tags (`/config?d=` first, then `/l/pretaloader.js`). The order matters; see the comments there.
- `src/lib/preta-cookie.js`: writes the backend's signed `preta_token` into the `preta_ctx` cookie.
