# Design: Custom Domain Migration (`guideus.tech`)

**Date:** 2026-12-13  
**Size:** Small change (DNS + GitHub Pages binding + canonical/SEO metadata updates)  
**Status:** Approved

## Intent & Why

Replace the default GitHub Pages URL (`https://httpsnooow.github.io/portfolio/`) with a memorable, personal custom domain (`https://guideus.tech/`) that reflects Guilherme's name (`Gui` + `Deus`) and engineering identity while keeping the existing zero-cost GitHub Pages + GitHub Actions deployment pipeline intact.

## Goals, Non-Goals & Anti-Goals

- **Goals:**
  - Serve the live portfolio at `https://guideus.tech/` (with `https://www.guideus.tech/` redirecting cleanly to the apex domain and HTTPS enforced via GitHub Pages / Let's Encrypt).
  - Keep existing CI/CD deployment in `.github/workflows/deploy.yml` (`actions/deploy-pages@v4`) working without regressions.
  - Add canonical URL and Open Graph URL metadata (`https://guideus.tech/`), plus `robots.txt` and `sitemap.xml`, for clean sharing and indexing.
- **Non-Goals:**
  - Changing hosting providers (staying on GitHub Pages, not migrating to Vercel/Cloudflare Pages).
  - Changing app routing (`#/blog` hash routing) or Vite's relative asset base (`base: './'`).
  - Rewriting portfolio content or hero copy.
- **Anti-Goals:**
  - Binding `guideus.tech` in GitHub Pages Settings **before** DNS is configured and propagated (would immediately break `https://httpsnooow.github.io/portfolio/` by redirecting visitors to an unresolved domain).
  - Adding an unused `public/CNAME` file (GitHub Pages explicitly ignores `CNAME` files when publishing from GitHub Actions `actions/deploy-pages`).
  - Leaving the custom domain unverified on the GitHub account (domain takeover risk).

## Constraints

- Repo deploys via GitHub Actions workflow (`build_type: "workflow"`, `actions/deploy-pages@v4`), so custom domain configuration lives in **GitHub Repository Settings → Pages** (or GitHub Pages API), not in a `CNAME` file.
- `vite.config.ts` uses `base: './'`, which already works both at root `/` (`https://guideus.tech/`) and on local preview / subpaths — no `base` change required.
- Domain registration (`guideus.tech`, available via RDAP check on 2026-12-13) and DNS record creation must be completed externally by Guilherme (e.g., via GitHub Student Developer Pack `.TECH` offer or registrar).

## Approaches Considered

1. **Approach 1 — `guideus.tech` on existing GitHub Pages *(Picked)***
   - Register `guideus.tech` (1st year free via GitHub Student Developer Pack `.TECH` offer or direct purchase), point apex `A`/`AAAA` + `www` `CNAME` to GitHub Pages, bind in Repo Settings → Pages, and add SEO metadata.
   - **Trade-off:** Exact desired name (`guideus.tech`) and zero-cost 1st year via Student Pack, at the expense of higher standard `.tech` annual renewal (~$43–49/yr after year 1 unless auto-renew is disabled or migrated later).
   - **Why picked:** Chosen by Guilherme as the preferred brand name.

2. **Approach 2 — Close `.me` / `.dev` variant (e.g., `gdeus.dev`, `guidedeus.me`) *(Not picked)***
   - Lower long-term renewal (~$12–17/yr), since `guideus.me` and `guideus.dev` are already taken.
   - **Trade-off:** Alters the preferred `guideus` string.

3. **Approach 3 — `guideus.is-a.dev` free community subdomain *(Not picked)***
   - Lifetime free and preserves `guideus`, via PR to `is-a-dev/register`.
   - **Trade-off:** Community subdomain rather than an owned root domain.

## Decided Details & Proposal Calls

**Decided by Guilherme:**
- Domain: **`guideus.tech`** (Approach 1).

**Proposal calls (review/override before planning):**
- **No `public/CNAME` file:** Because `.github/workflows/deploy.yml` uses `actions/deploy-pages@v4`, GitHub ignores repository `CNAME` files. Configure the custom domain exclusively through GitHub Pages Settings / API after DNS propagates.
- **Safe two-stage cutover:** Guilherme registers `guideus.tech`, adds GitHub domain verification (`TXT`), and configures DNS (`A` + `AAAA` + `www` `CNAME`) first; only after verifying DNS resolution do we bind `guideus.tech` on GitHub Pages and enable `Enforce HTTPS`.
- **Metadata & crawlability updates:** Add `<link rel="canonical" href="https://guideus.tech/" />` and `<meta property="og:url" content="https://guideus.tech/" />` in `index.html`, plus minimal `public/robots.txt` and `public/sitemap.xml` pointing to `https://guideus.tech/`.
- **Keep `DATA.hero.workspacePath` as `~/portfolio`:** Keep the hero micro-bar unchanged unless Guilherme prefers showing `guideus.tech`.
- **Keep `vite.config.ts` `base: './'`:** Keeps local preview and root domain deployment equally safe.
- **GitHub profile `blog` field (optional):** Optionally update `@httpSnooow`'s GitHub profile website from LinkedIn to `https://guideus.tech` once live.

## What's Left to the Builder

- Verify DNS propagation for `guideus.tech` (`A`/`AAAA`) and `www.guideus.tech` (`CNAME`).
- Apply repo changes (`index.html`, `public/robots.txt`, `public/sitemap.xml`) and add/verify automated test coverage for the canonical/`og:url` metadata if appropriate.
- Run `pnpm test`, `pnpm lint`, `pnpm typecheck`, and `pnpm build` to verify clean build output.
- Bind `guideus.tech` to `httpSnooow/portfolio` GitHub Pages and confirm `https://guideus.tech/` + `Enforce HTTPS` once DNS is live.
