# Toward Human Brain Foundation Models (HBFM): Modeling and Understanding Human Brain Computation at Scale

This repository hosts the static website for **Toward Human Brain Foundation Models (HBFM): Modeling and Understanding Human Brain Computation at Scale**, a proposed **ICLR 2027 Workshop** in **San Francisco, California, USA** (April 29 or 30, 2027), building on our [CCN 2026 satellite event](https://kriegeskorte-lab.github.io/ccn-satellite-human-brain-foundation-model/).

The workshop brings together researchers across machine learning, computational and cognitive neuroscience, neuroimaging (fMRI, EEG, MEG, and intracranial recordings), and neurotechnology to advance Human Brain Foundation Models (HBFMs) for both scientific understanding and translational applications.

## Website Content

The homepage (`index.html`) includes:

- **Home (`#hero`)**: workshop title, ICLR 2027 Workshop label, action buttons (`Call for Papers` and `Join Program Committee`), date (`April 29th or 30th, 2027`), and location (`San Francisco, California, USA`).
- **About (`#intro`)**: overview of Human Brain Foundation Models and motivation building on the CCN 2026 satellite event.
- **Speakers and Panelists (`#speaker`)**: 11 tentatively confirmed speakers and panelists arranged in a centered `4–3–4` grid.
- **Event Schedule (`#schedule`)**: schedule section (to be announced).
- **Call for Papers (`#submission`)**: auto-updating 5-milestone **Important Dates** timeline, **Topics of Interest**, and **Submission Guidelines** (Regular Papers up to 9 pages, Short Papers 3–5 pages, OpenReview peer review, non-archival policy, and ICLR 2027 LLM usage compliance).
- **Organizers (`#organizer`)**: workshop organizer profiles and affiliations.
- **Sponsors (`#sponsors`)**: sponsor logos and links.
- **FAQ (`#faq`)**: foldable `<details>` / `<summary>` frequently asked questions and contact email link (`emai.html`).

## Project Structure

- `index.html`: main homepage for the HBFM Workshop.
- `emai.html`: standalone contact email page linked from the FAQ section.
- `AGENTS.md`: repository guide and editing guidelines for coding agents.
- `assets/css/style.css`: Squadfree-derived site CSS plus custom navbar, hero, card, timeline, and foldable FAQ styles.
- `assets/js/main.js`: rAF-throttled passive scroll UI controller, smooth scrolling, mobile nav, AOS setup, and auto-updating submission timeline logic.
- `assets/vendor/`: vendored frontend libraries (`index.html` loads only Bootstrap, Bootstrap Icons, and AOS).
- `images/`: hero backgrounds, compressed speaker/organizer portraits, sponsor logos, and favicons (`images/favicon/`).
- `portfolio-details.html`: upstream Squadfree template sample page (inactive).

## Local Preview

This is a static site with no build step or package manager required. To preview locally:

```sh
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/index.html
```

## Notes

- Favicons under `images/favicon/` are generated from `images/favicon/HBFM_blue_logo.png`.
- The site is based on the BootstrapMade Squadfree template.
