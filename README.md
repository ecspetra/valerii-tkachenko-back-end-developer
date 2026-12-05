# Valerii Tkachenko — Portfolio

A personal portfolio landing page for Valerii Tkachenko, Senior Software Developer.
It is a single-page site with a clean dark design, parallax effects and scroll animations,
and it works on every screen size, from phones to wide desktop screens.

**Live site:** https://www.valeriitkachenko.dev

![Hero section](docs/screenshots/hero.png)

## Features

- **Sections:** About me, Experience timeline, Tech Stack, Education and contact links
- **Parallax and scroll animations** built with `react-scroll-parallax` and `react-intersection-observer`
- **Sticky header** that highlights the section you are reading, plus a menu for mobile
- **Downloadable resume** (PDF) linked from the header
- **Responsive layout** built with Tailwind CSS
- **SEO and social previews:** meta tags, Open Graph image, favicons and a web manifest

## Screenshots

| About me | Experience |
| --- | --- |
| ![About me](docs/screenshots/summary.png) | ![Experience](docs/screenshots/experience.png) |

| Tech Stack | Education |
| --- | --- |
| ![Tech Stack](docs/screenshots/skills.png) | ![Education](docs/screenshots/education.png) |

<p align="center">
  <img src="docs/screenshots/mobile.png" alt="Mobile view" width="300" />
</p>

## Tech stack

- [Next.js](https://nextjs.org/) 16 (Pages Router, Turbopack)
- [React](https://react.dev/) 19 and [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 3
- [React Scroll Parallax](https://react-scroll-parallax.damnthat.tv/) and [React Intersection Observer](https://github.com/thebuilder/react-intersection-observer)
- [Font Awesome](https://fontawesome.com/) icons
- ESLint and Prettier

## Getting started

### Requirements

- **Node.js 20.9 or newer.** The version used for development is in [`.nvmrc`](.nvmrc).
- **npm**, which comes with Node.js

### Install and run locally

```bash
# 1. Clone the repository
git clone git@github.com:ecspetra/valerii-tkachenko-front-end-developer.git
cd valerii-tkachenko-front-end-developer

# 2. Use the Node.js version from .nvmrc (if you use nvm)
nvm use

# 3. Install dependencies
npm ci

# 4. Start the development server
npm run dev
```

Open http://localhost:3000 in your browser. The page reloads when you edit files.

### Available scripts

| Command         | What it does                                  |
| --------------- | --------------------------------------------- |
| `npm run dev`   | Starts the development server with hot reload |
| `npm run build` | Creates an optimized production build         |
| `npm run start` | Serves the production build (run `build` first) |
| `npm run lint`  | Checks the code with ESLint                   |

## Deployment

The site is fully static, so you can host it anywhere that runs Next.js.

### Vercel (recommended)

1. Push the repository to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new). Vercel detects Next.js on its own, so no settings are needed.
3. Optional: add your own domain under **Project → Settings → Domains**.

Every push to `main` then deploys automatically.

### Your own server

```bash
npm ci
npm run build
npm run start            # serves on port 3000
# or choose a port:
npm run start -- -p 8080
```

Use a process manager such as `pm2` or `systemd` to keep it running, and put a reverse proxy
(for example Nginx) in front of it for HTTPS.

## Project structure

```
public/
  assets/images/      # photos and the Open Graph image
  favicon/            # favicons and web manifest
  resume/             # resume PDF
src/
  pages/              # Next.js pages (_app, _document, index)
  components/         # page sections: TopBanner, Summary, Experience, Skills, Education…
  app/components/     # shared UI: Header, Footer, Button, Title
  app/assets/         # SVG illustrations and animations as React components
  constants/          # content: experience, skills, contacts, links
  hooks/              # header animation, mobile menu, shape resizing
  styles/             # global styles and Tailwind layers
docs/screenshots/     # images used in this README
```

### Updating the content

Most of the text lives in `src/constants/`:

- `experienceList.ts`: jobs, roles, dates and achievements
- `skillsList.ts`: the Tech Stack list
- `contactsList.ts` and `links.ts`: contact details and social links

To update the resume, replace the PDF in `public/resume/`. If the file name changes, update `resumeFileName` in `src/app/components/Button/index.tsx`.

---

Designed and developed by Yuliia Tkachenko.
