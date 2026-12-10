# Thanos' Personal Portfolio

A personal portfolio website for introducing myself, highlighting selected software projects, and making it easy to get in touch. The site is built as a responsive, single-page experience with a clean interface and smooth navigation between sections.

## What you'll find

- **Hero** — a short introduction and availability status.
- **About** — background, development interests, and approach.
- **Projects** — selected work with descriptions and technology tags.
- **Contact** — email, GitHub, and LinkedIn links.

## Built with

- React 19
- TypeScript
- Vite
- CSS

## Run locally

You will need Node.js 22 and npm.

```bash
git clone https://github.com/Athakouk/personal-portfolio.git
cd personal-portfolio
npm ci
npm run dev
```

Vite prints the local URL in the terminal when the development server is ready.

## Available commands

| Command           | Description                                         |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Start the local development server                  |
| `npm run build`   | Type-check and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally                |
| `npm run lint`    | Run ESLint                                          |

## Project structure

```text
src/
├── components/   Reusable header, footer, project card, and availability badge
├── data/         Project content
├── sections/     Hero, About, Projects, and Contact sections
├── App.tsx       Page layout
├── App.css       Page and section styles
└── index.css     Global styles and design tokens
public/           Static assets
```

## Customize

- Edit `src/data/projects.tsx` to update project titles, descriptions, images, technologies, and links.
- Update the text in `src/sections/` and the contact details in `src/sections/Contact.tsx` to make the portfolio your own.
- Replace the example project `#` links in `src/data/projects.tsx` with real demo and repository URLs.

## Deployment

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the site and deploys `dist/` to GitHub Pages when changes are pushed to `main`. Enable GitHub Pages for the repository using **GitHub Actions** as the build and deployment source.