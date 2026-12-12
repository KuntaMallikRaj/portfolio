# Kunta Mallik Raj — Portfolio

![Preview of the portfolio: the name Mallik Raj in heavy type over a morning sky, with a paper plane on a dotted flight path](src/app/opengraph-image.png)

My personal site. I'm a backend software engineer at **eSentire**, where I own the real-time CDC and WebSocket infrastructure behind a multi-tenant SOC platform used by 2,000+ tenants. Outside work I build and run my own products.

## What's on the site

- **Experience:** the real-time pipeline I built at eSentire (Postgres triggers + Snowflake → Amazon SNS → WebSocket service), with the numbers behind it: 4.5M+ events a month, ~200 ms edit-to-screen, critical-finding response cut from 15 to 5 minutes.
- **Products I founded:** [eMpTy campus](https://emptycampus.com), a school-management SaaS live in 5 schools, and [HeyDSA](https://heydsa.com), an interview-prep platform with 1K+ users.
- **Developer tools and open source:** [DevDeck](https://marketplace.visualstudio.com/items?itemName=kuntamallikraj.devdeck-start-page), my VS Code extension; Python packages on PyPI; merged pull requests to open-source projects.
- **Projects, writing, publications, and an about page** with skills, education and recognition.

## Built with

- **Next.js 16** (App Router), fully static export (`output: "export"`)
- **React 19** and **TypeScript**
- **Tailwind CSS v4**
- **Fonts:** Archivo (display), IBM Plex Sans and Mono (text), Instrument Serif (figures), via `next/font`
- **Hosting:** Netlify, deployed automatically from `main`

No UI kit and no animation library: the motion is CSS (including scroll-driven animations) plus two small client components.

## Design

- **Two themes, one click.** Light is an early-morning sky with drifting clouds; dark is true black. The choice follows the system setting by default, is remembered, and is applied before first paint, so there's no flash.
- **Motion with a job.** The hero loads as one sequence: the name rises letter by letter, a tagline rotates, and a paper plane loops on a dotted path. Further down, headings wipe in, figures count up, a trail fills the experience timeline behind the plane, pipeline stages light up as an event passes, cards carry a cursor spotlight, clouds move at different depths, and pages crossfade on navigation.
- **Accessible by default.** Every animation turns off under `prefers-reduced-motion`; cursor effects only run with a precise pointer; keyboard focus is always visible; split text is still read as whole words by screen readers.

## Project structure

```
src/
  app/                  routes (one folder per page), layout, global styles
    opengraph-image.png link-preview image
    sitemap.ts          sitemap.xml, built from Netlify's URL
    robots.ts           robots.txt
    icon.svg            tab icon (plus apple-icon.png)
  components/
    Sections.tsx        every page section (Intro, Experience, Products, ...)
    Pipeline.tsx        the animated eSentire pipeline card
    Header.tsx          floating pill navigation
    Footer.tsx          closing call to action
    Sky.tsx             sky backdrop and clouds
    ThemeToggle.tsx     light/dark switch
    CountUp.tsx         count-up figures
    Interactions.tsx    cursor spotlight and tilt
    PageTransition.tsx  page-to-page transitions
  lib/
    data.ts             all site content
    site.ts             public site address
public/                 résumé PDF, photos, product screenshots, DevDeck demo
```

## Editing content

Everything shown on the site lives in [`src/lib/data.ts`](src/lib/data.ts): profile, experience and metrics, products, projects, open source, writing, publications, skills and achievements. Edit it and every page updates; no component changes needed.

## Run locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To build the static site into `out/`:

```bash
npm run build
```

## Deployment

Netlify builds every push to `main` with `npm run build` and publishes `out/` (see [`netlify.toml`](netlify.toml)). Netlify's `URL` environment variable sets the absolute links in the sitemap, robots file and link previews, so a custom domain needs no code change.

## Contact

[kuntamallikraj@gmail.com](mailto:kuntamallikraj@gmail.com) · [LinkedIn](https://www.linkedin.com/in/kuntamallikraj/) · [GitHub](https://github.com/KuntaMallikRaj)
