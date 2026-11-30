# Agent Instructions

## Project Overview

This repository is a static website for **Toward Human Brain Foundation Models (HBFM): Modeling and Understanding Human Brain Computation at Scale**, a proposed **ICLR 2027 Workshop** in **San Francisco, California, USA** (April 29 or 30, 2027), building on the CCN 2026 satellite event.

There is no package manager, build system, framework, test runner, or server-side code in the repo.

Primary first-party files:

- `index.html`: active HBFM Workshop homepage.
- `emai.html`: standalone contact email page linked from the FAQ section.
- `README.md`: project summary.
- `assets/css/style.css`: shared Squadfree-derived site CSS plus local layout, pill navbar, hero buttons, rounded `.member-info` cards, Submission/timeline widget, and foldable FAQ styles.
- `assets/js/main.js`: rAF-throttled passive scroll UI controller (sticky header, active nav link, back-to-top), smooth scrolling, mobile nav, AOS initialization (respecting `prefers-reduced-motion`), and the auto-updating Submission timeline (`data-submission-timeline`).
- `images/`: hero backgrounds (`golden-gate-2.jpg` [AVIF format], `golden-gate.jpg`), speaker portraits (`images/speakers/`, resized to max `600px`), organizer portraits (`images/organizers/`, resized to max `600px`), sponsor logos (`images/sponsors/`), placeholder (`portrait_placeholder.png`), and favicons (`images/favicon/`, generated from `images/favicon/HBFM_blue_logo.png`).

Template files:

- `portfolio-details.html`: upstream Squadfree sample page. Do not treat as active production content.

Vendor files:

- `assets/vendor/` contains vendored Bootstrap, Bootstrap Icons, Boxicons, AOS, GLightbox, Isotope, Swiper, PureCounter, and php-email-form assets. `index.html` only loads what it actually uses (`aos`, `bootstrap`, `bootstrap-icons`) with `defer` on scripts; unused vendor bundles are omitted from `index.html` and guarded in `assets/js/main.js`. Do not edit vendored files unless explicitly requested.

## Active Homepage Content

The active `index.html` page has these sections in order:

- `#hero`: workshop title, ICLR 2027 Workshop label, two horizontal action buttons (`Call for Papers` and `Join Program Committee`), date (`April 29th or 30th, 2027`), location (`San Francisco, California, USA`), and `images/golden-gate-2.jpg` background (preloaded with `fetchpriority="high"`).
- `#intro`: About section introducing Human Brain Foundation Models (HBFMs) and referencing the prior CCN 2026 satellite event.
- `#speaker`: 11 tentatively confirmed speakers and panelists arranged in three centered rows (`4–3–4`, using `row-cols-lg-4`) with circular portraits and rounded `.member-info` cards.
- `#schedule`: Event Schedule section (currently "To be announced...", with a commented-out table template).
- `#submission`: Call for papers section containing:
  - **Important Dates**: auto-updating 5-milestone timeline widget (`data-submission-timeline`, driven by `data-date` / `data-end-date` attributes in `assets/js/main.js`, converting to a vertical timeline on mobile).
  - **Topics of Interest**: 8 topics in a 2-column grid.
  - **Submission Guidelines**: side-by-side **Regular Papers (Up to 9 pages)** and **Short Papers (3–5 pages)** track cards, page-limit note, and a 2×2 policy grid (**Review**, **Presentation**, **Publication**, **LLM Usage**).
- `#organizer`: organizer cards with circular portraits and rounded `.member-info` cards.
- `#sponsors`: sponsor logo cards (`images/sponsors/`).
- `#faq`: grouped foldable `<details>` / `<summary>` FAQ list (7 common questions) plus a direct contact link to `emai.html`.

The centered navbar uses content-sized pill links (`width: auto`, `gap: 8px`) linking in section order to: Home (`#hero`), About (`#intro`), Speakers (`#speaker`), Schedule (`#schedule`), Submission (`#submission`), Organizers (`#organizer`), Sponsors (`#sponsors`), and FAQ (`#faq`).

## Local Development

Because this is a static site, pages can be opened directly in a browser. A local HTTP server is useful for checking relative asset loading:

```sh
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/index.html
```

If port `8000` is occupied, use another port with `python3 -m http.server <port>`.

## Editing Guidelines

- Keep edits small and localized. Most content changes should be made in `index.html`; shared presentation changes belong in `assets/css/style.css`; interactive behaviors belong in `assets/js/main.js`.
- Preserve the existing Bootstrap/Squadfree structure unless a requested change requires broader cleanup.
- Do not re-add unused vendor CSS/JS bundles to `index.html` or `background-attachment: fixed` on `#hero`.
- Keep below-the-fold `<img>` elements using `loading="lazy" decoding="async"`, and resize new speaker/organizer portraits to `<= 600px` on the longest side.
- Keep `.faq-list` built with native `<details>` / `<summary>` elements and keep timeline milestone dates in `data-date="YYYY-MM-DD"` (and optional `data-end-date`) so auto-updates, keyboard navigation, and `prefers-reduced-motion` continue to work.
- Keep image references relative, e.g. `images/golden-gate-2.jpg`, `images/speakers/<name>.jpg`, or `images/favicon/favicon-32x32.png`.
- Validate externally sourced dates, schedules, venue/room details, speaker names/affiliations, submission/committee links, and conference links before changing public event information.
- Treat `index.html` and `emai.html` as the active site pages unless the user adds another page explicitly.

## Validation Checklist

After content or style changes:

- Open `index.html` locally and check desktop and mobile widths.
- Confirm the header navigation scrolls to existing section IDs (`#hero`, `#intro`, `#speaker`, `#schedule`, `#submission`, `#organizer`, `#sponsors`, `#faq`).
- Confirm image paths resolve, including `images/golden-gate-2.jpg`, portraits under `images/speakers/` and `images/organizers/`, sponsor logos under `images/sponsors/`, and favicons under `images/favicon/`.
- Verify the Submission timeline highlights the correct upcoming milestone and renders cleanly horizontally on desktop and vertically on mobile.
- Verify the hero action buttons, `4–3–4` speaker rows, and foldable FAQ items work via both click and keyboard.
- Check browser console errors and run `node --check assets/js/main.js` after editing JS.

Optional static preview:

```sh
python3 -m http.server 8000
```

There is no configured automated test suite in this repo.

## Repository Notes

- `.gitignore` ignores `.DS_Store`, editor files, logs/temp files, dependency folders, and common build/cache outputs.
- Favicons under `images/favicon/` are generated from `images/favicon/HBFM_blue_logo.png`; browsers may cache them aggressively.
- `.DS_Store` files may already exist in the working tree; avoid committing them.
