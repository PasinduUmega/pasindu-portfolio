# Pasindu Umega - Portfolio (React + Vite)

The same 3D portfolio as the single-file version, rebuilt as a React project.

## Run it

You need Node.js 18 or newer.

```
npm install
npm run dev
```

Open http://localhost:5173.

## Build and deploy

```
npm run build
```

This makes the `dist/` folder. Deploy that folder:

- **Netlify:** drag `dist/` onto app.netlify.com/drop, or connect the repo with build command `npm run build` and publish directory `dist`.
- **Vercel:** import the repo; it detects Vite automatically.
- **GitHub Pages:** upload the contents of `dist/` (paths are relative, so a subfolder works).

## Where to edit

| What | File |
|---|---|
| Name, role, about text, skills, projects, journey, contact | `src/data.js` |
| Project images | `public/assets/projects/` + `PROJECT_IMAGES` in `src/data.js` |
| Your photo | `public/assets/portrait.webp` (transparent background) |
| Logo | `public/assets/logo-mark.webp`, `public/assets/logo-full.webp` |
| Colours, fonts, layout | `src/styles.css` |
| Sections (markup) | `src/components/*.jsx` |
| 3D scene, smooth scroll, animations, popup | `src/engine.js` |
| Tech logos on skills | `src/logos.js` (Simple Icons, CC0) |

### Change your photo

1. Use a photo with the background removed (PNG or WebP with transparency), cropped from head to hips.
2. Save it as `public/assets/portrait.webp`.
3. In `src/data.js`, set `PORTRAIT.ratio` to width / height of the image, and `headX`, `headY`, `neckY` to where the head centre and neck are (0 to 1 from the top-left). In `src/styles.css`, set `--pr` to the same ratio.

### Add or change a project image

Put a landscape image (about 1600 x 1000) in `public/assets/projects/`, then write its file name next to the project in `PROJECT_IMAGES`. A missing file falls back to generated cover art.

## Still to fill in (TODO in src/data.js)

- LinkedIn: replace `/feed/` with your profile link (`https://www.linkedin.com/in/...`).
- Wildfire ML and water tank projects: real description, features and GitHub links.
- Confirm graduation year and status.

## Stack

React 18, Vite 5, Three.js r128, GSAP 3.12.5, Lenis 1.1.13.
