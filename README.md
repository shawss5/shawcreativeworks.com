# shawcreativeworks.com

Source for the Shaw Creative Works website, hosted on Netlify.

- Current version: v29 (live since Dec 14, 2026): v28 (Dec 13, Flooring & Tile and History Firsthand privacy/terms pages) plus: the Cyber Basics web self-check was removed; Cyber Basics is now only the iPhone app. Links on the site point to the App Store, `/cyber-basics/` redirects to `/#cyber-basics`, and the app's privacy policy and terms pages stay.
- Deploys are made from the zip files in the website folder on the Shaw drive (`shawcreativeworks-deploy-vNN-LIVE.zip`); this repository is a backup copy of what is live.
- `netlify.toml` holds the security headers. Its Content-Security-Policy blocks inline scripts, so page scripts live in their own `.js` files.
- `mind anchor-privacy-policy.html` and `shaw_creative_works_single_file_website_index.html` are older files kept so existing links keep working.
