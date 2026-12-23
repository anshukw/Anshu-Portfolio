<div align="center">
  <h1>Anshu Kushwaha</h1>
  <h3>Full Stack Developer · Navi Mumbai, India</h3>

  <p>
    Backend-focused full stack developer building secure REST APIs, admin dashboards and CI/CD delivery pipelines.
  </p>

  <p>
    <a href="https://anshukw.vercel.app/"><strong>Live site →</strong></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Tailwind_CSS_3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS 3" />
    <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
  </p>
</div>

---

## About this portfolio

The source code for my personal portfolio, designed and developed by me. It is a single-page site with a dark interface, built to present my work, stack and experience to recruiters and clients.

### Features

- **Dark, minimal design** with one variable font across UI text and headings.
- **The page as a network diagram**: a black and white sequence diagram behind the content follows the scroll, from the visitor's own connection to a GitHub Actions release.
- **Scroll-triggered reveal animations**, with an active-section highlight in the navigation.
- **Glowing wordmark footer**: an outlined name that lights up around the cursor and drifts on its own when idle.
- **Projects, services, stack, experience and FAQ sections**, all driven by one data file (`src/data.js`).
- **Working contact form** that sends messages through Web3Forms.
- **SEO ready**: meta and social tags, structured data (Person, WebSite, ProfilePage), sitemap, robots.txt, a social preview image and an `llms.txt` summary for AI assistants.
- **Accessible**: skip link, visible focus states and support for reduced motion.
- **Fully responsive** from small phones to large desktops.

---

## Tech stack

### This site

| Area | Technologies |
| :--- | :--- |
| Framework | React 19 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 3, PostCSS, Autoprefixer |
| Fonts | Self-hosted variable font, Playfair Display (Fontsource) |
| Forms | Web3Forms |
| Code quality | ESLint 9 |
| Hosting | Vercel |

### What I work with

| Layer | Main | Also |
| :--- | :--- | :--- |
| Interface | Next.js | React, Astro, Tailwind CSS, Bootstrap |
| API | FastAPI | Flask, Node.js, WordPress |
| Data | PostgreSQL | MySQL, SQLite, Supabase, Firebase |
| Delivery | Docker | GitHub Actions, Cloudflare, AWS, Vercel, Linux, Git |
| Languages | TypeScript, Python | JavaScript, Java, PHP, HTML, CSS |

---

## Featured projects

### 1. Real-Time E-Commerce Price Monitor
Tracks product prices and stock in real time, with price-history charts and email alerts the moment a price drops.
- **Tech:** Next.js 14, Supabase, cron jobs, Firecrawl API, Tailwind CSS, Vercel
- [Live demo](https://shopalert.vercel.app/) · [Source code](https://github.com/anshukw/real-time-price-monitor)

### 2. Multi-User Chat Room
Secure real-time messaging over WebSockets, with private chats started by email invitation and PBKDF2-hashed passwords.
- **Tech:** Python, Flask, Socket.IO, Firestore, Gunicorn, Vercel
- [Live demo](https://chattingroomapp.vercel.app/) · [Source code](https://github.com/anshukw/multi-user-chat-room)

### 3. Scorify
Converts SGPA, CGPA and percentage with the Mumbai University formulas and produces an instant PDF report.
- **Tech:** Python, Flask, ReportLab, Vercel
- [Live demo](https://scorifyy.vercel.app/) · [Source code](https://github.com/anshukw/academic-score-calculator)

---

## Run it locally

Requires **Node.js 20.19+ or 22.12+**.

```bash
git clone https://github.com/anshukw/Anshu-Portfolio.git
cd Anshu-Portfolio
npm install
```

To make the contact form send messages, copy `.env.example` to `.env` and add a free access key from [Web3Forms](https://web3forms.com/):

```bash
VITE_WEB3FORMS_KEY=your-access-key
```

Then start the dev server:

```bash
npm run dev
```

### Scripts

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build the production site into `dist/` and prerender the page to HTML |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check the code with ESLint |

### Project structure

```
public/            static files: icons, og-image, robots.txt, sitemap.xml, llms.txt
src/
  components/      one file per section (Hero, Projects, Stack, Footer, ...)
  assets/          images and fonts
  data.js          all site content: links, projects, experience, FAQ
  hooks.js         scroll reveal, active section, scroll state
  wire.js          geometry and script of the network diagram behind the page
  index.css        fonts, base styles and animations
index.html         meta tags and structured data
```

To change any text on the site, edit `src/data.js`; the layout code does not need to change.

---

## Contact

- **Email:** [anshu04232@gmail.com](mailto:anshu04232@gmail.com)
- **LinkedIn:** [linkedin.com/in/anshukw](https://www.linkedin.com/in/anshukw)
- **GitHub:** [github.com/anshukw](https://github.com/anshukw)

---

<p align="center">Designed and developed by Anshu Kushwaha · © 2026</p>
