# BioTA compact static website
Upload the contents of this folder to the GitHub Pages root. Remove obsolete HTML pages from previous versions. No build step. Test locally using `python -m http.server 8000` and open http://localhost:8000 (JSON fetch requires HTTP).

- index.html: single public entry point; app.js: routing and rendering; style.css: shared styling.
- conference.json: annual registration settings and displayed date. Other year references in translated content must also be updated manually.
- translations.json: localized home sections and navigation; archive.json: localized archive sections; speakers.json: localized speaker profiles; profile-chrome.json: profile navigation.
- editor.html, editor.css, editor.js, editor-i18n.js: trilingual (EN/RO/HU) visual content editor. Open editor.html on the hosted site or local HTTP server; it loads the current JSON content. It can also import the six JSON files manually. It exports changes and staged media as a ZIP with an update/ directory. It does not publish changes or require credentials.
- archive-documents, pdfjs, archive-reader.js/css: original PDFs and continuous reader.

New routes: index.html?lang=ro&page=home, index.html?lang=en&page=archive&year=2025, index.html?page=speaker&id=diana-sahy&lang=en. Old standalone URLs are not retained.

## Archive-based content (2027)

- Source: official BIO.T.A. 2023–2026 offline archive supplied by the organisers. Historical documents are original files, stored locally.
- Registration dates and two confirmed 2027 fee categories are published. Other categories, inclusions, refund policy, template, form and university payment link remain pending. Do not activate registration or payments until the relevant official links and instructions are ready.
- The 2025 and 2026 committee lists and collaborators appear in the archive only. Current edition committee members and partners remain pending.

## Scientific perspectives
- themes.json: editable history, present research directions, infrastructure and official source links in EN/RO/HU.
- Example: index.html?lang=en&page=theme&topic=molecular (topics: molecular, earth, ecology).
- The three scientific perspective cards open the respective pages. Departmental descriptions are summaries of official sources, not independent rankings.


## Visual content editor

1. Open `editor.html` on your GitHub Pages website or start a local server with `python -m http.server 8000` and open `http://localhost:8000/editor.html`.
2. Select the interface language in the header (remembered locally), the editing module, and the content language independently. Modify text in fields; the preview reflects your local changes. Change the annual settings only after confirmation, and review hard-coded year/edition mentions in all current-edition texts.
3. To add a keynote, select Invited speakers and add the name, affiliation, biography and portrait. A new profile is created in all three languages; translate the text afterwards. The current keynote placeholder, if present, is replaced.
4. To add an archived edition, create a new year with three localized summaries and optional PDF files. Add archived speakers using the speaker editor.
5. The media controls stage replacement images and documents in the `images/` and `archive-documents/` paths. Check the preview and ensure the data is correct before exporting. Use unique filenames or intentionally replace the corresponding existing file.
6. Click **Download update (.zip)** / **Descarcă actualizarea (.zip)** / **Frissítés letöltése (.zip)**. Extract the ZIP and upload the contents of the `update/` directory, preserving folder structure. Commit the changes and reload the editor only after GitHub Pages publishes the update.

The editor does not require passwords, tokens, a database or ChatGPT. It does not authenticate editors because it cannot commit to or edit the hosted site: publishing remains restricted to repository collaborators. Unsaved changes exist only in the open browser tab, so export before closing or reloading. The preview is a simplified, isolated view, not a fully interactive copy of the public website. Use the local HTTP server to verify all pages before publication.

The registration dates and public link are in conference.json; fee descriptions and payment instructions are in the localized registration section. The admin does not process payments or collect participant data. For new editions, manually review dates, year references, registration settings, prices and current speaker/committee lists in all languages.

## Winter header photograph

- Dave LZ, snow-covered Cluj-Napoca city centre, [Unsplash](https://unsplash.com/photos/a-view-of-a-city-from-a-high-point-of-view-b0VQ_liiXps). Reused under the [Unsplash License](https://unsplash.com/license).
- The image is stored locally in `images/cluj-winter-city-centre.jpg`. The previous panoramic image is retained; edit the hero background in `style.css` to restore it. The seasonal snowfall remains unchanged.
