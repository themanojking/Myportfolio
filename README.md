# Developer Portfolio — Terminal Edition

A responsive, single-page portfolio built with **React + Vite + Tailwind CSS v4**.
The visual theme is "code editor / terminal" — sections are labeled like file
paths (`~/home`, `~/skills`...), and the hero has a typing terminal animation.

## Sections included

| Section    | What it shows |
|------------|---------------|
| **Home**   | Animated terminal intro, headline, resume download button, social links |
| **Skills** | Languages / frontend / backend / tools, grouped, with progress bars |
| **Projects** | Project cards with description, tech stack tags, GitHub + live demo links, status badge |
| **About**  | Bio written as a `README.md` file, plus a quick-facts card |
| **Contact** | A validated contact form — on submit, it opens **WhatsApp** in a new tab with the name, email, and message pre-filled, ready to send. Direct WhatsApp / email / GitHub / LinkedIn links are shown alongside it. |

Other things included:
- Fully responsive (mobile menu, fluid type, stacked grids on small screens)
- Scroll-spy navbar (highlights the section you're currently viewing)
- Keyboard-focus styles and `prefers-reduced-motion` support
- A download button wired to `/public/resume.pdf`

## 1. Run it locally

```bash
npm install
npm run dev
```

Then open the local URL shown in your terminal (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
```

This outputs a deployable static site to `dist/`. You can host that folder on
Vercel, Netlify, GitHub Pages, or any static host.

## 2. Customize your content

Almost everything you'll want to change lives in **`src/data.js`**:

- `profile` — your name, role, tagline, bio, location, email, social links
- `profile.whatsapp` — your WhatsApp number **with country code, digits only**
  works best, e.g. `"919999999999"` for India. The contact form uses this to
  build the `wa.me` link.
- `skills` — add/remove/edit skill names, categories, and proficiency (0–100)
- `projects` — add/remove project cards (title, description, tech stack, links)

## 3. Add your resume

Replace `public/resume.pdf` with your real resume — **keep the same filename**
(`resume.pdf`) and the download button in the hero section will work
automatically with no code changes.

## 4. Colors & fonts

The whole color palette and fonts are defined as CSS variables in
`src/index.css` under the `@theme` block (Tailwind v4's CSS-based config):

```css
--color-bg: #0a0e14;       /* page background */
--color-cyan: #5ccfe6;     /* primary accent */
--color-amber: #ffd173;    /* secondary accent */
...
```

Change a value there and it updates everywhere that color is used.

## Tech stack

- React 19 + Vite
- Tailwind CSS v4 (CSS-first config, no `tailwind.config.js` needed)
- [lucide-react](https://lucide.dev/) for icons
