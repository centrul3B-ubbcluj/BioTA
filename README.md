# BioTA compact static website
Upload the contents of this folder to the GitHub Pages root. Remove obsolete HTML pages from previous versions. No build step. Test locally using `python -m http.server 8000` and open http://localhost:8000 (JSON fetch requires HTTP).

- index.html: single public entry point; app.js: routing and rendering; style.css: shared styling.
- conference.json: annual registration settings and displayed date. Other year references in translated content must also be updated manually.
- translations.json: localized home sections and navigation; archive.json: localized archive sections; speakers.json: localized speaker profiles; profile-chrome.json: profile navigation.
- editor.html: local JSON field editor. Open a file, choose a record, edit fields, export and replace the original. Rich text fields contain HTML; adding records or changing structure requires editing JSON directly. The editor does not publish changes or require credentials.
- archive-documents, pdfjs, archive-reader.js/css: original PDFs and continuous reader.

New routes: index.html?lang=ro&page=home, index.html?lang=en&page=archive&year=2025, index.html?page=speaker&id=diana-sahy&lang=en. Old standalone URLs are not retained.

## Archive-based content (2027)

- Source: official BIO.T.A. 2023–2026 offline archive supplied by the organisers. Historical documents are original files, stored locally.
- Registration formats, prior fees and inclusions are clearly labelled as historical guidance. Do not activate 2027 payments or registration until fees, dates, eligibility, refund policy, template, form and university link are confirmed.
- The 2025 and 2026 committee lists and collaborators appear in the archive only. Current edition committee members and partners remain pending.

## Scientific perspectives
- themes.json: editable history, present research directions, infrastructure and official source links in EN/RO/HU.
- Example: index.html?lang=en&page=theme&topic=molecular (topics: molecular, earth, ecology).
- The three scientific perspective cards open the respective pages. Departmental descriptions are summaries of official sources, not independent rankings.
