# shawcreativeworks.com

Source for the Shaw Creative Works website, hosted on Netlify.

- Current version: v32 (live since Dec 21, 2026): v29 plus the Siding & Soffit (v30, Dec 15) and Insulation & Attic (v32, Dec 21) privacy and terms pages, and the v31 changes made in another session.
- Deploys are made from the zip files in the website folder on the Shaw drive (`shawcreativeworks-deploy-vNN-LIVE.zip`); this repository is a backup copy of what is live.
- `netlify.toml` holds the security headers. Its Content-Security-Policy blocks inline scripts, so page scripts live in their own `.js` files.
- `mind anchor-privacy-policy.html` and `shaw_creative_works_single_file_website_index.html` are older files kept so existing links keep working.
