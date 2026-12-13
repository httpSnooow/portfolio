# Custom Domain Migration (`guideus.tech`) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Configure the portfolio repository and GitHub Pages deployment to serve cleanly on `https://guideus.tech/` with verified DNS, enforced HTTPS, canonical/Open Graph URL metadata, and crawlability files (`robots.txt`, `sitemap.xml`).

**Architecture:** Keep the existing GitHub Actions deployment workflow (`.github/workflows/deploy.yml` with `actions/deploy-pages@v4`) and Vite's relative `base: './'`. Split execution into two stages: (1) safe, testable repository metadata and static crawlability files with zero impact on the currently live `httpsnooow.github.io/portfolio/` URL; (2) DNS-gated GitHub Pages custom domain binding and live HTTPS verification once Guilherme finishes registering `guideus.tech` and pointing DNS.

**Tech Stack:** Vite 6, React 19, TypeScript 5.8, Vitest 3, GitHub Actions (`actions/deploy-pages@v4`), GitHub CLI (`gh`).

**Spec:** `docs/superpowers/specs/2026-12-13-custom-domain-guideus-tech-design.md`

## Global Constraints

- Target domain is `https://guideus.tech/` (apex canonical, `www.guideus.tech` redirecting to apex).
- Do NOT create `public/CNAME` — `actions/deploy-pages@v4` (`build_type: "workflow"`) ignores repository `CNAME` files.
- Do NOT bind `guideus.tech` in GitHub Pages Settings/API before DNS resolves to GitHub Pages IPs (`185.199.108-111.153`).
- Keep `base: './'` in `vite.config.ts`, hash routing (`#/blog`), and `DATA.hero.workspacePath: '~/portfolio'` unchanged.
- All existing tests (`pnpm test`), lint (`pnpm lint`), typecheck (`pnpm typecheck`), and production build (`pnpm build`) must pass.

## Review Focus

- **Premature Pages binding before DNS propagates:** Binding `cname` while `guideus.tech` returns NXDOMAIN breaks the live `httpsnooow.github.io/portfolio/` URL — pinned by explicit DNS gate in Task 2 Step 1.
- **Accidental `public/CNAME` creation:** Conflicts with `actions/deploy-pages@v4` workflow conventions — pinned by negative existence assertion in `src/__tests__/domain-config.test.ts`.
- **Protocol or host drift (`http://` or `www.` in metadata/sitemap):** Causes duplicate indexing or invalid Open Graph canonical URLs — pinned by exact `https://guideus.tech/` assertions in `src/__tests__/domain-config.test.ts`.
- **Vite `base` regression breaking local preview or asset loading:** Pinned by `base: './'` assertion in `src/__tests__/domain-config.test.ts` and `pnpm build` output check.
- **Async Let's Encrypt TLS provisioning after binding:** GitHub Pages may take a few minutes after setting `cname` before `https_enforced` succeeds — handled by explicit status verification in Task 2 Steps 3–4.

---

### Task 1: Canonical Domain Metadata & Crawlability Assets

**Files:**
- Modify: `index.html:11-24`
- Create: `public/robots.txt`
- Create: `public/sitemap.xml`
- Create: `src/__tests__/domain-config.test.ts`

**Interfaces:**
- Consumes: `index.html`, `vite.config.ts`, `public/` static directory copied verbatim into `dist/` by Vite.
- Produces: Canonical and `og:url` head tags (`https://guideus.tech/`), `dist/robots.txt`, `dist/sitemap.xml`, and `src/__tests__/domain-config.test.ts`.

- [ ] **Step 1: Write the failing test in `src/__tests__/domain-config.test.ts`**

```ts
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const rootDir = process.cwd();

describe('Custom domain metadata and crawlability (guideus.tech)', () => {
  it('declares canonical and og:url for https://guideus.tech/ in index.html', () => {
    const html = fs.readFileSync(path.resolve(rootDir, 'index.html'), 'utf-8');
    expect(html).toContain('<link rel="canonical" href="https://guideus.tech/" />');
    expect(html).toContain('<meta property="og:url" content="https://guideus.tech/" />');
    expect(html).not.toContain('http://guideus.tech');
    expect(html).not.toContain('www.guideus.tech');
  });

  it('publishes valid robots.txt and sitemap.xml for https://guideus.tech/', () => {
    const robots = fs.readFileSync(path.resolve(rootDir, 'public/robots.txt'), 'utf-8');
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Allow: /');
    expect(robots).toContain('Sitemap: https://guideus.tech/sitemap.xml');

    const sitemap = fs.readFileSync(path.resolve(rootDir, 'public/sitemap.xml'), 'utf-8');
    expect(sitemap).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(sitemap).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(sitemap).toContain('<loc>https://guideus.tech/</loc>');
    expect(sitemap).toContain('</urlset>');
  });

  it('omits public/CNAME (ignored by actions/deploy-pages) and keeps relative Vite base', () => {
    expect(fs.existsSync(path.resolve(rootDir, 'public/CNAME'))).toBe(false);
    const viteConfig = fs.readFileSync(path.resolve(rootDir, 'vite.config.ts'), 'utf-8');
    expect(viteConfig).toMatch(/base:\s*['"]\.\/['"]/);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test -- src/__tests__/domain-config.test.ts`
Expected: FAIL — `index.html` lacks canonical/`og:url`, and `public/robots.txt` / `public/sitemap.xml` do not exist.

- [ ] **Step 3: Update `index.html` and create `public/robots.txt` and `public/sitemap.xml`**

- In `index.html`, immediately after `<meta property="og:type" content="website" />`, add:
  - `<meta property="og:url" content="https://guideus.tech/" />`
- In `index.html`, immediately before `<link rel="icon" ... />`, add:
  - `<link rel="canonical" href="https://guideus.tech/" />`
- Create `public/robots.txt`:
  ```txt
  User-agent: *
  Allow: /

  Sitemap: https://guideus.tech/sitemap.xml
  ```
- Create `public/sitemap.xml`:
  ```xml
  <?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
      <loc>https://guideus.tech/</loc>
    </url>
  </urlset>
  ```

- [ ] **Step 4: Run full verification suite and inspect `dist/` output**

Run:
- `pnpm test` → Expected: all test suites PASS including `src/__tests__/domain-config.test.ts`.
- `pnpm lint` → Expected: exit code 0, zero warnings/errors.
- `pnpm typecheck` → Expected: exit code 0.
- `pnpm build` → Expected: exit code 0, `dist/robots.txt` and `dist/sitemap.xml` exist, `dist/CNAME` does NOT exist.

- [ ] **Step 5: Commit Task 1**

```bash
git add index.html public/robots.txt public/sitemap.xml src/__tests__/domain-config.test.ts
git commit -m "chore(seo): add guideus.tech canonical metadata, robots.txt, and sitemap.xml"
```

---

### Task 2: DNS Verification & GitHub Pages Custom Domain Binding (Post-DNS Gate)

**Files:**
- None (external GitHub Pages configuration + live verification; optionally GitHub profile `blog` field)

**Interfaces:**
- Consumes: Task 1 pushed to `origin/main` + external DNS records configured by Guilherme (`guideus.tech` `A` → `185.199.108-111.153`, optional `AAAA` → `2606:50c0:8000-8003::153`, `www.guideus.tech` `CNAME` → `httpsnooow.github.io`).
- Produces: Live `https://guideus.tech/` with enforced HTTPS and `www.guideus.tech` redirect.

- [ ] **Step 1: Verify external DNS propagation and GitHub domain verification (`TXT`) before touching GitHub Pages**

Run:
```powershell
Resolve-DnsName -Name guideus.tech -Type A
Resolve-DnsName -Name guideus.tech -Type AAAA -ErrorAction SilentlyContinue
Resolve-DnsName -Name www.guideus.tech -Type CNAME
Resolve-DnsName -Name _github-pages-challenge-httpSnooow.guideus.tech -Type TXT -ErrorAction SilentlyContinue
```
Expected: `guideus.tech` resolves to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (plus optional `2606:50c0:8000-8003::153` for IPv6); `www.guideus.tech` resolves to `httpsnooow.github.io`; `_github-pages-challenge-httpSnooow.guideus.tech` `TXT` exists and is verified in GitHub Account Settings → Pages (or explicitly confirmed skipped by Guilherme).
**Gate:** If DNS has not propagated yet, STOP and wait for Guilherme to finish DNS setup before running Steps 3–4.

- [ ] **Step 2: Push `main` and confirm GitHub Actions deploy passes**

Run: `git push origin main` then `gh run list --workflow=deploy.yml --limit 1`
Expected: latest `Deploy to GitHub Pages` run completes with `success`.

- [ ] **Step 3: Bind `guideus.tech` on GitHub Pages and verify HTTPS enforcement**

Run:
```powershell
gh api -X PUT repos/httpSnooow/portfolio/pages -f cname=guideus.tech -f build_type=workflow
gh api repos/httpSnooow/portfolio/pages --jq '{cname, html_url, https_enforced, https_certificate: .https_certificate.state}'
```
Expected: `cname` is `"guideus.tech"` and `html_url` is `"https://guideus.tech/"`. If `https_enforced` is `false` while GitHub provisions the certificate, wait until `https_certificate.state` is `"approved"` and run `gh api -X PUT repos/httpSnooow/portfolio/pages -f cname=guideus.tech -f build_type=workflow -F https_enforced=true`.

- [ ] **Step 4: Run live HTTP/HTTPS smoke checks**

Run:
```powershell
$homeRes = Invoke-WebRequest -Uri https://guideus.tech/ -UseBasicParsing
$homeRes.StatusCode
$homeRes.Content -match '<link rel="canonical" href="https://guideus\.tech/" />'
(Invoke-WebRequest -Uri https://guideus.tech/robots.txt -UseBasicParsing).Content
(Invoke-WebRequest -Uri https://guideus.tech/sitemap.xml -UseBasicParsing).Content
$wwwRes = Invoke-WebRequest -Uri https://www.guideus.tech/ -MaximumRedirection 0 -SkipHttpErrorCheck -UseBasicParsing
[PSCustomObject]@{ Status = $wwwRes.StatusCode; Location = $wwwRes.Headers.Location }
```
Expected: HTTP 200 on apex, `robots.txt`, and `sitemap.xml`; homepage HTML contains `<link rel="canonical" href="https://guideus.tech/" />`; `https://www.guideus.tech/` returns 301/308 with `Location: https://guideus.tech/`.

- [ ] **Step 5: Optional — Update GitHub profile `blog` URL (only if Guilherme confirms)**

Run (if confirmed): `gh api -X PATCH user -f blog=https://guideus.tech`
Expected: `gh api user --jq .blog` returns `"https://guideus.tech"`.
