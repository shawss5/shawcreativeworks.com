# shawcreativeworks.com

Source for the Shaw Creative Works website, hosted on Netlify.

- Current version: v33 (live since Dec 21, 2026): v32 (Siding & Soffit and Insulation & Attic privacy/terms pages) plus the Shed & Carport Estimator work card linking to the App Store.
- Deploys are made from the zip files in the website folder on the Shaw drive (`shawcreativeworks-deploy-vNN-LIVE.zip`); this repository is a backup copy of what is live.
- `netlify.toml` holds the security headers. Its Content-Security-Policy blocks inline scripts, so page scripts live in their own `.js` files.
- `mind anchor-privacy-policy.html` and `shaw_creative_works_single_file_website_index.html` are older files kept so existing links keep working.
