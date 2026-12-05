// Where this site lives and which Preta it talks to. One place, so the new deploy only needs env vars.
//
// new-saas-era is the v5 copy of saas_nextjs: same pages, same backend (saas-backend on Render),
// but it runs on the NEW loader (loader-v5) and the NEW dashboard (app.pretasystems.com/v5).
// The old site (saas-nextjs-flax.vercel.app) stays on loader-v2 for whoever is using it.

/** Public URL of this deploy, e.g. https://new-saas-era.netlify.app. Set it in the host's env. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

/** The domain Preta knows this site by: the loader's ?d= value and the leads scope. Must match the
 *  domain registered in the v5 dashboard. */
export const SITE_DOMAIN = new URL(SITE_URL).host;

/** v5 loader and v5 dashboard API. Override only to point a test build somewhere else. */
export const PRETA_LOADER = (process.env.NEXT_PUBLIC_PRETA_LOADER || "https://loader-v5.pretasystems.com").replace(/\/+$/, "");
export const PRETA_API = (process.env.NEXT_PUBLIC_PRETA_API || "https://app.pretasystems.com/v5/api").replace(/\/+$/, "");
