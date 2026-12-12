# shawcreativeworks.com

Source for the Shaw Creative Works website, hosted on Netlify.

- Current version: v26 (live since Dec 12, 2026): v25 (Dec 8, Cyber Basics section and self-check at `/cyber-basics/`) plus the Cyber Basics iPhone app privacy policy and terms pages.
- Deploys are made from the zip files in the website folder on the Shaw drive (`shawcreativeworks-deploy-vNN-LIVE.zip`); this repository is a backup copy of what is live.
- `netlify.toml` holds the security headers. Its Content-Security-Policy blocks inline scripts, so page scripts live in their own `.js` files.
- `mind anchor-privacy-policy.html` and `shaw_creative_works_single_file_website_index.html` are older files kept so existing links keep working.
