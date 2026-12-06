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

- [Next.js](https://nextjs.org/) 16 (Pages Router, Turbopack, static export)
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

| Command         | What it does                                                        |
| --------------- | ------------------------------------------------------------------- |
| `npm run dev`   | Starts the development server with hot reload                       |
| `npm run build` | Builds the static site into the `out/` folder                       |
| `npm run start` | Serves `out/` locally with [`serve`](https://github.com/vercel/serve) to preview the build (run `build` first) |
| `npm run lint`  | Checks the code with ESLint                                         |

## Deployment

The project is built as a static export (`output: 'export'` in `next.config.js`).
`npm run build` writes plain HTML, CSS, JS, fonts and images to `out/`, so any static
hosting can serve it and no Node.js is needed on the server.

1. Build the site:

   ```bash
   npm ci
   npm run build
   ```

2. Optional: preview the build locally with `npm run start` (prints the local URL).
3. Upload the **contents** of `out/` to the web root of your static hosting
   (an Nginx/Caddy server, GitHub Pages, Netlify, Cloudflare Pages, an S3 bucket and so on).

Notes:

- Images are not optimized at request time (`images: { unoptimized: true }`): files from
  `public/` are served as they are, so keep them reasonably small.
- `out/404.html` is the "page not found" page. Configure the server to return it for unknown paths.
- The site expects to be served from the root of the domain. To serve it from a subfolder,
  set `basePath` in `next.config.js` and rebuild.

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
