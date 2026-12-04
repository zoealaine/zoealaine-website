# zoealaine.com

Static site for zoealaine.com, published by Vercel straight from this repo's top level (framework preset "Other", no build step).

- Everything at the top level is what goes live. `vercel.json` turns on clean URLs (`/capacity` serves `capacity.html`) and redirects old Framer paths.
- `_source/` holds the page fragments and build scripts. `.vercelignore` keeps it off the live site.
