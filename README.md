# Kalash Tyagi: Portfolio

An interactive 3D universe built with React, React Three Fiber, GSAP and Framer Motion.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # development server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Edit your information

Everything is in two files: **`src/data/portfolio.js`** and **`src/data/projects.js`**.

| To change | Edit |
| --- | --- |
| Name, roles, headline, about text, photo, resume | `profile` in portfolio.js |
| Email, LinkedIn, GitHub | `contact` |
| Skill planets (keep six) | `planets` |
| Experience and education | `timeline` |
| Certificates | `certifications` |
| Web projects (up to ten get an island) | `webProjects` in projects.js |
| Dashboards | `dataProjects` in projects.js |

- The order of `webProjects` and `dataProjects` is the order in the lists. The first project opens by default.
- Screenshots go in `public/projects/` (1200 x 675 WebP). Replace `public/Kalash-Tyagi-Resume.pdf` to update the resume.
- Leave out any optional field, such as `demo` or `challenges`, and that part is hidden.
- Colours are the variables at the top of `src/styles/base.css`.
- World positions and camera stops are in `src/lib/world.js`.

### Contact form

By default the form opens the visitor's email app with the message filled in. To receive
messages directly, create a form at [formspree.io](https://formspree.io) and paste its URL into
`contact.formEndpoint`.

## Folder structure

```
public/              resume, photo, project screenshots
src/
  data/              the two files to edit
  sections/          Hero, About, Skills, Projects, Analytics, Achievements, Contact
  components/        navigation, Explore mode, case studies, project viewer
  three/             the 3D universe, one file per world
  hooks/             scroll reveal, card tilt
  lib/               map of the universe, scroll journey, shared state, sound
  styles/            base, layout, explore, sections
```

## Deploy

Push the project to a GitHub repository first.

**Vercel:** Add New > Project > import the repository > Deploy. Vite is detected automatically.
From the terminal: `npx vercel --prod`.

**Netlify:** Add new site > Import an existing project. Build command `npm run build`, publish
directory `dist`. From the terminal: `npm run build`, then `npx netlify deploy --prod --dir=dist`.

## Performance and accessibility

- Three.js loads after the page is readable, in its own file, and pauses in hidden tabs.
- Phones get fewer particles, simpler shaders and a lower resolution. Slow devices step down automatically.
- With `prefers-reduced-motion`, the scene is a still image and nothing moves on its own.
- If WebGL is unavailable, the page falls back to a CSS background.
- Sound is off by default and generated in the browser, so there is no audio file to download.
