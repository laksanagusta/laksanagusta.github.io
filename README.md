# Dika Laksana — Portfolio

Run `python3 -m http.server 4173` and open [the homepage](http://localhost:4173/) or [the engagement gallery](http://localhost:4173/engagement/). The site uses static HTML, CSS and JavaScript. No build step is required.

- `index.html` contains the profile, Manrisk feature, experience, testimonial, contributions and Jakarta clock.
- `engagement/index.html` serves the interactive gallery of 21 prints from seven photos at `/engagement/`. Its gallery script handles drag, pan, reset and full-photo viewing.
- `styles.css` supplies both layouts and the [design system](http://localhost:4173/design-system.html). Keep that page and [DESIGN.md](DESIGN.md) in sync.
- `script.js` handles the case study dialog, the contribution snapshot and the clock.
- `assets/portfolio/`, `assets/engagement/` and `assets/fonts/` contain local artwork, optimized photographs and licensed fonts.

The Manrisk link opens a local summary based on the supplied screenshot. The Wonder frame shows one testimonial with a 1 / 4 counter. Its arrows stay disabled until additional quotes are available. The contribution grid and total reproduce the design snapshot.

The existing GitHub Pages workflow publishes on pushes to `main`. All internal asset paths are relative so both routes work under a project subdirectory.
