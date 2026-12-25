# shawcreativeworks.com

Source for the Shaw Creative Works website, hosted on Netlify.

- Current version: v39 (live since Dec 24, 2026): v38 plus terms and privacy pages for 15 estimators — Stairs & Railings, Plumbing Rough-In, Electrical Rough-In, Wall & Floor Framing, HVAC Ductwork, Cabinets & Countertops, Brick & Stone Veneer, Pole Barn, Pergola & Patio Cover, Irrigation & Sprinklers, Gravel & Asphalt Driveway, Dock & Boardwalk, Basement Finishing, Solar Panels, Garage Door & Opener.
- Deploys are made from the zip files in the website folder on the Shaw drive (`shawcreativeworks-deploy-vNN-LIVE.zip`); this repository is a backup copy of what is live.
- `netlify.toml` holds the security headers. Its Content-Security-Policy blocks inline scripts, so page scripts live in their own `.js` files.
- `mind anchor-privacy-policy.html` and `shaw_creative_works_single_file_website_index.html` are older files kept so existing links keep working.
