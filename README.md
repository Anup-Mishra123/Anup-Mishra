# Anup Mishra — Portfolio (React + Vite)

A full-stack developer portfolio built with **HTML, CSS, JavaScript, and React** together, using Vite as the build tool.

## Project structure

```
portfolio-react/
├── index.html          # HTML entry point — loads the React app
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx         # JS entry point — mounts React to the DOM
    ├── App.jsx           # Main React component (all sections)
    └── styles.css        # Global CSS (design system, layout, animations)
```

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

This outputs a static site to `dist/` that you can deploy anywhere (Vercel, Netlify, GitHub Pages, etc).

## Editing content

All the content (projects, skills, layers, certifications) lives as plain arrays at the top of `src/App.jsx` — edit those arrays to update the site without touching the layout code.
