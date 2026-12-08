# Bio.T.A. 2027

**Biodiversity, Traditions and Present**  
12th edition · 14–15 May 2027 · Cluj-Napoca, Romania

The official conference website project for Bio.T.A., organised by the Faculty of Biology and Geology and the Centre for Systems Biology, Biodiversity and Bioresources (3B) at Babeș-Bolyai University.

## Website features

- Trilingual content: English, Romanian and Hungarian.
- Responsive, centred academic layout.
- Dropdown navigation with five main menu items.
- Local, optimised WebP photographs.
- Manrope and Source Sans 3 typography, with system font fallbacks.
- Static HTML, CSS and JavaScript; no build process required.

The conference language is English.

## Repository structure

```text
.
├── index.html          # English (default)
├── ro.html             # Romanian
├── hu.html             # Hungarian
├── biota-logo.webp     # Conference emblem
├── images/             # Local photographs and speaker portraits
└── README.md           # Project documentation
```

## Deployment on GitHub Pages

1. Upload the extracted website files to the repository root.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, select:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
4. Click **Save** and wait for deployment to complete.
5. Open the published URL displayed in the Pages settings.

Subsequent commits to the publishing branch trigger automatic updates.

## Local preview

Open `index.html` in a web browser. Keep the `images/` folder and logo alongside the HTML files. Photographs are stored locally; Google Fonts requires internet access, but fallback fonts are available offline.

## Maintaining the website

Update all three HTML files when changing conference information:

- Dates, deadlines and registration details.
- Scientific programme and invited speakers.
- Venue and field-trip information.
- Meeting prizes and conference policies.
- Contact information and previous editions.

Keep image filenames and relative paths consistent across all language versions. Additional portraits are included for future archive use.

## Photographs and permissions

Photographic source material includes the Cluj panorama from calatoriicuizistoric.ro, Botanical Garden imagery from UBB, museum imagery from cimec.ro, illustrative conference photographs from Fusion Conferences and AD/PD, and speaker portraits from the official Bio.T.A. faculty website.

Confirm image provenance, reuse permissions and appropriate credits before public publication. Replace illustrative conference photographs with authentic Bio.T.A. photographs where possible. The white hero emblem is a CSS silhouette rather than a traced outline.

## Publication checklist

- [ ] Confirm dates, deadlines and registration links.
- [ ] Approve the draft code of conduct and meeting prizes.
- [ ] Verify speaker information and photographic permissions.
- [ ] Check all three language versions and mobile navigation.
- [ ] Test the published website and internal links.

## Version

Version 18 — nine Explore cards, centred responsive photographic layout.

## Explore card photographs

Five additional photographs supplied in round2.zip are stored locally. All nine Explore cards use distinct images. Conference stock photographs are illustrative; confirm reuse permissions before publication.


## Responsive layout (version 16)

- Desktop: three Explore columns; centred 1280 px maximum width.
- Tablet: two columns; collapsible navigation below 900 px.
- Phone: single-column Explore cards; two speaker columns where space permits.
- Replace the three HTML files to update an existing version 15 deployment.

## Version 18 — Explore cards

- Nine cards, including a combined Organisers & Contact card.
- Three desktop columns, two tablet columns and one phone column.
- All nine card images are distinct; existing local assets are reused.

## Discipline images

User-supplied WebP images stored locally in images/. Source credits below are carried over from the previous version; confirm that the supplied files correspond to these sources. Display resized/cropped with CSS.
- [Phengaris teleius](https://commons.wikimedia.org/wiki/File:Phengaris_teleius_294A2918.jpg) — Christian Pirkl, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- [Phylogenetic tree of life](https://commons.wikimedia.org/wiki/File:Phylogenetic_Tree_of_Life.png) — Crion, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- [Nautilus shell](https://commons.wikimedia.org/wiki/File:Nautilus_shell-1.jpg) — Gardemarin1, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

## Discipline card layout

Molecular biology, Earth sciences, then ecology. Images occupy approximately the top third and fade into each card using a CSS gradient mask. Local image references are used; prior source credits are retained. The butterfly is visually centred using CSS.
