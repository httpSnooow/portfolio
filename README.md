<!-- ═══════════════════════════════════════════════════════════════════
     Hero — Terminal Dossier (Rosé Pine × Nebula / Dawn)
     ═══════════════════════════════════════════════════════════════════ -->
<p align="center">
  <a href="https://httpsnooow.github.io/portfolio/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg" />
      <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.svg" />
      <img src="./assets/hero-dark.svg" alt="Guilherme Eduardo — Developer Portfolio (Rosé Pine Nebula / Dawn)" width="860" />
    </picture>
  </a>
</p>

<!-- ═══════════════════════════════════════════════════════════════════
     Overview & Quick Links
     ═══════════════════════════════════════════════════════════════════ -->
Personal developer portfolio and technical blog built with **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Vite** — crafted in a chrome-free **Rosé Pine × Nebula / Dawn** ricing aesthetic with zero emojis and WCAG-conscious contrast.  
Continuously verified and deployed to **GitHub Pages** on every push to `main` via GitHub Actions (`test`, `lint`, `typecheck`, `build`).

<p align="left">
  <a href="https://httpsnooow.github.io/portfolio/">
    <img src="https://img.shields.io/badge/Live-httpsnooow.github.io%2Fportfolio-1a1720?style=flat-square&logo=githubpages&logoColor=0c0b0f&labelColor=9ccfd8" alt="Live Portfolio on GitHub Pages" />
  </a>
  <a href="https://github.com/httpSnooow/portfolio/actions/workflows/deploy.yml">
    <img src="https://img.shields.io/badge/CI%2FCD-GitHub_Pages-1a1720?style=flat-square&logo=githubactions&logoColor=0c0b0f&labelColor=c4a7e7" alt="GitHub Pages CI/CD Workflow" />
  </a>
  <a href="https://lucsouza.com/">
    <img src="https://img.shields.io/badge/Inspired_by-lucsouza.com-1a1720?style=flat-square&labelColor=f6c177" alt="Design inspired by lucsouza.com" />
  </a>
  <a href="https://github.com/SikandarJODD/portfolio-template">
    <img src="https://img.shields.io/badge/Template-SikandarJODD%2Fportfolio--template-1a1720?style=flat-square&logo=github&logoColor=0c0b0f&labelColor=eb6f92" alt="Template by SikandarJODD/portfolio-template" />
  </a>
</p>

---

<!-- ═══════════════════════════════════════════════════════════════════
     Design & Credits
     ═══════════════════════════════════════════════════════════════════ -->
## Design &amp; Credits

This portfolio's design is **heavily inspired by [lucsouza.com](https://lucsouza.com/)** and built using **[SikandarJODD/portfolio-template](https://github.com/SikandarJODD/portfolio-template)** as the base template, customized with a personal **Rosé Pine × Nebula / Dawn** design system, desktop ricing motifs, and a hash-routed technical blog.

<p align="center">
  <a href="https://lucsouza.com/"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/credits/lucsouza-dark.svg" /><source media="(prefers-color-scheme: light)" srcset="./assets/credits/lucsouza-light.svg" /><img src="./assets/credits/lucsouza-dark.svg" alt="lucsouza.com — Primary portfolio design inspiration" width="48.8%" /></picture></a>&nbsp;
  <a href="https://github.com/SikandarJODD/portfolio-template"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/credits/portfolio-template-dark.svg" /><source media="(prefers-color-scheme: light)" srcset="./assets/credits/portfolio-template-light.svg" /><img src="./assets/credits/portfolio-template-dark.svg" alt="SikandarJODD/portfolio-template — Base portfolio template" width="48.8%" /></picture></a>
</p>

---

<!-- ═══════════════════════════════════════════════════════════════════
     Architecture & Highlights
     ═══════════════════════════════════════════════════════════════════ -->
## Highlights

- **Rosé Pine Dual Theme** — Full **Nebula (dark)** and **Dawn (light)** palettes with a synchronous pre-hydration script in `index.html` (zero flash of wrong theme), `localStorage` persistence, and `prefers-color-scheme` live sync.
- **Chrome-Free Ricing Hero** — Zebar-inspired status strip, Starship `λ` two-line prompt, blinking block cursor, pixel-crisp avatar frame, and Fastfetch 6-dot palette indicator (`prefers-reduced-motion` aware).
- **Structured Portfolio Sections** — Nine accessible `<section>` landmarks covering Hero, About, expandable Work Experience, Education, Skills, 4 Projects with custom inline SVG architecture schematics, Certifications + 7 interactive Google Cybersecurity labs, Featured Blog, and Contact.
- **Hash-Routed Blog &amp; ASCII Art** — Static-friendly client routing (`#/blog`, `#/blog/:slug`) with category filtering, reading view, and procedural Rosé Pine ASCII cover scenes rendered locally with zero external image dependencies.
- **Floating Dock &amp; Motion** — Interactive bottom `DockNavbar` with tooltips, active view indicator, social links, theme toggle, and `BlurFade` entrance transitions.

<details>
<summary><strong>Project Structure &amp; Routes</strong> · source layout &amp; hash navigation</summary>
<br />

```text
portfolio/
├── .github/workflows/deploy.yml     # CI gate (test, lint, typecheck, build) & GitHub Pages deploy
├── public/favicon.svg               # Rosé Pine SVG favicon
└── src/
    ├── App.tsx                      # Root SPA shell & 9 home sections
    ├── index.css                    # Tailwind CSS v4 + Rosé Pine Nebula / Dawn tokens
    ├── data/
    │   ├── resume.ts                # Centralized profile, work, education, projects & certs
    │   └── blog.ts                  # Blog posts, categories & query helpers
    ├── lib/
    │   ├── ascii-art.ts             # Procedural Rosé Pine ASCII cover generator
    │   ├── router.ts                # Hash router (#hero, #/blog, #/blog/:slug)
    │   └── theme.tsx                # ThemeProvider & system preference sync
    ├── components/
    │   ├── artwork/                 # Brand emblems, project schematics & ASCII covers
    │   ├── blog/                    # BlogIndex, BlogCard & BlogPostView
    │   ├── magic/                   # BlurFade & Dock motion primitives
    │   ├── portfolio/               # HeroSection, ResumeCard, ProjectCard, CertificationItem, DockNavbar
    │   └── ui/                      # Avatar, Badge & Tooltip primitives
    └── __tests__/                   # Vitest + Testing Library unit & integration suites
```

| Route / Hash | View |
|:---|:---|
| `#` · `#hero` · `#projects` · `#certifications` | Main portfolio page with smooth section anchor scrolling |
| `#/blog` | Full blog archive with category filter pills |
| `#/blog/:slug` | Individual article view with ASCII hero cover &amp; adjacent post navigation |

</details>

---

<!-- ═══════════════════════════════════════════════════════════════════
     Stack
     ═══════════════════════════════════════════════════════════════════ -->
## Stack

| Domain | Technologies |
|:---|:---|
| **Core** | ![React 19](https://img.shields.io/badge/React_19-1a1720?style=flat-square&logo=react&logoColor=9ccfd8) ![TypeScript](https://img.shields.io/badge/TypeScript-1a1720?style=flat-square&logo=typescript&logoColor=9ccfd8) ![Vite 6](https://img.shields.io/badge/Vite_6-1a1720?style=flat-square&logo=vite&logoColor=c4a7e7) |
| **Styling &amp; Motion** | ![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS_v4-1a1720?style=flat-square&logo=tailwindcss&logoColor=9ccfd8) ![Motion](https://img.shields.io/badge/Motion-1a1720?style=flat-square&logo=framer&logoColor=f6c177) ![Lucide](https://img.shields.io/badge/Lucide_Icons-1a1720?style=flat-square&logo=lucide&logoColor=eb6f92) |
| **Testing &amp; Quality** | ![Vitest](https://img.shields.io/badge/Vitest-1a1720?style=flat-square&logo=vitest&logoColor=f6c177) ![Testing Library](https://img.shields.io/badge/Testing_Library-1a1720?style=flat-square&logo=testinglibrary&logoColor=eb6f92) ![ESLint 9](https://img.shields.io/badge/ESLint_9-1a1720?style=flat-square&logo=eslint&logoColor=c4a7e7) |
| **Delivery** | ![pnpm](https://img.shields.io/badge/pnpm-1a1720?style=flat-square&logo=pnpm&logoColor=f6c177) ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-1a1720?style=flat-square&logo=githubactions&logoColor=9ccfd8) ![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-1a1720?style=flat-square&logo=githubpages&logoColor=c4a7e7) |

---

<!-- ═══════════════════════════════════════════════════════════════════
     Development & CI
     ═══════════════════════════════════════════════════════════════════ -->
## Local Development

```bash
git clone https://github.com/httpSnooow/portfolio.git
cd portfolio
pnpm install
pnpm dev
```

<details>
<summary><strong>Scripts &amp; CI Verification</strong> · test, lint, typecheck, build &amp; deploy</summary>
<br />

| Command | Purpose |
|:---|:---|
| `pnpm dev` | Start Vite development server with HMR |
| `pnpm test` | Run the Vitest + Testing Library suite once |
| `pnpm test:watch` | Run Vitest in interactive watch mode |
| `pnpm lint` | Run ESLint across all TypeScript / TSX sources |
| `pnpm typecheck` | Run strict `tsc -b --noEmit` verification |
| `pnpm build` | Type-check and compile the static bundle into `dist/` |
| `pnpm preview` | Serve the production `dist/` bundle locally |

<sub>Every push to `main` executes `pnpm test`, `pnpm lint`, `pnpm typecheck`, and `pnpm build` before publishing `dist/` via `.github/workflows/deploy.yml`.</sub>

</details>

---

<p align="center">
  <b>Open to SWE, Backend &amp; FDE roles — let's build systems that last.</b>
</p>

<p align="center">
  <a href="https://httpsnooow.github.io/portfolio/">
    <img src="https://img.shields.io/badge/Portfolio-Live_Site-1a1720?style=flat-square&logo=githubpages&logoColor=0c0b0f&labelColor=f6c177" alt="Live Portfolio" />
  </a>
  <a href="https://github.com/httpSnooow">
    <img src="https://img.shields.io/badge/GitHub-httpSnooow-1a1720?style=flat-square&logo=github&logoColor=0c0b0f&labelColor=eb6f92" alt="GitHub Profile" />
  </a>
  <a href="https://linkedin.com/in/gedo">
    <img src="https://img.shields.io/badge/LinkedIn-in%2Fgedo-1a1720?style=flat-square&labelColor=9ccfd8" alt="LinkedIn" />
  </a>
  <a href="mailto:gededeus@gmail.com">
    <img src="https://img.shields.io/badge/Email-gededeus@gmail.com-1a1720?style=flat-square&logo=gmail&logoColor=0c0b0f&labelColor=c4a7e7" alt="Email" />
  </a>
</p>
