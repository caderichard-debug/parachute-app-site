# Parachute Security Landing Site

Static GitHub Pages landing page for Parachute Security.

## Files

- `index.html`: Page markup and content
- `styles.css`: Visual design and responsive layout
- `script.js`: Form validation + async submit messaging

## Formspree setup

1. Create a Formspree form and copy the endpoint (looks like `https://formspree.io/f/xxxxxxx`).
2. Update the `action` attribute in `index.html` on the waitlist form.
3. Commit and deploy.

## Local preview

From the repo root:

```bash
python3 -m http.server 8080 --directory site
```

Open [http://localhost:8080](http://localhost:8080).

## Publish only this folder to public repo

From repo root:

```bash
git subtree split --prefix site -b site-publish
git remote add parachute-site https://github.com/caderichard-debug/parachute-app-site.git
git push parachute-site site-publish:main
```

If the remote already exists, skip the add step.
