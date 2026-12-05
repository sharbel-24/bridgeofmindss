# Bridge of Minds — single-page template

Open `index.html` through a local server (e.g. `npx serve .`); video autoplay and module loading can fail from file://.

- `scss/main.scss` — source styles. Brand tokens ($ink, $bone, $cobalt, $lilac) sit at the top.
- `css/main.css` — compiled output. Recompile with Dart Sass (`sass scss/main.scss css/main.css`) or `python3 tools/scssc.py scss/main.scss css/main.css`.
- `js/main.js` — all interactions (GSAP 3.12.5 + ScrollTrigger, Lenis 1.1.13, Three.js r128, loaded from CDN).
- `media/` — PLACEHOLDER loops. Replace hero.mp4 (showreel/hero) and p1–p6.mp4 / .jpg (project previews) with real footage.
- Content arrays (services, projects, clients, testimonials) are at the top of js/main.js.
- The contact form is not connected: hook the submit handler in js/main.js to your backend.
