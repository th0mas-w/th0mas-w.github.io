# th0mas-w.github.io

Personal portfolio site for Thomas W, hosted on [GitHub Pages](https://th0mas-w.github.io).

## Sections

| Section | Description |
|---------|-------------|
| **About / Bio** | Short biography and contact links |
| **Projects** | Showcase of personal and open-source projects |
| **Career** | Work history with role highlights |
| **Education** | Degrees and qualifications |

## Tech stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite 8](https://vite.dev) – build tool & dev server
- Plain CSS (no UI framework)

## Getting started

```bash
# Install dependencies
npm install

# Start the dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Updating content

All site content lives in a single file:

```
src/data/content.ts
```

Edit the exported `bio`, `projects`, `career`, and `education` objects to update what is displayed on the site. No other files need to change for content updates.

## Deployment

The site is deployed automatically to GitHub Pages on every push to `main` via GitHub Actions (see `.github/workflows/deploy.yml` when configured).
