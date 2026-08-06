# Sorriso Albania — Premium Static Website

Pure HTML, CSS and JavaScript. No Node.js, npm or framework required.

## Preview

Double-click `index.html`.

## Configure contacts

Open `js/config.js` and replace:
- `googleSheetsWebhookUrl`
- `whatsappNumber`
- `phoneNumber`
- `emailAddress`
- `siteUrl`

## Reviews

The reviews section is intentionally hidden until genuine client feedback is available.

## Google Sheets

1. Create a Sheet tab named `Richieste`.
2. Add columns matching the included Apps Script.
3. Open Extensions → Apps Script.
4. Paste `google-app-script/google-apps-script.gs`.
5. Replace spreadsheet and Drive folder IDs.
6. Deploy as Web App.
7. Put the `/exec` URL into `js/config.js`.

## Publish with GitHub Pages

Upload all files so `index.html` is in the repository root.
Then go to Settings → Pages → Deploy from a branch → main → root.

## Legal

The privacy, cookie and terms pages are templates and require professional legal review before launch.


## Final amendments included

- Removed the Italian language label from the header.
- Removed the hero assistance card.
- Replaced both visual assets with clean image-only crops.
- Rebuilt the pricing section as a full-width panoramic Vlora background.
- Added a dark-to-transparent gradient so the table is readable while the city and sea remain visible.
- Removed the testimonials section until real reviews are available.
