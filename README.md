# Personal website

My portfolio site: a short intro, my skills, and the projects I've built.

**Live:** https://adrian-laure-380845480605.europe-west1.run.app

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| Projects | `projects.html` |
| About | `about.html` |
| Contact | `contact.html` |

Shared styling lives in `styles.css`, and `filter.js` runs the project filter tabs.

## Stack

- Plain HTML, CSS and a little JavaScript, with no build step
- Served by nginx in a Docker container
- Hosted on Google Cloud Run (europe-west1)

## Run locally

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765.

## Deploy

```bash
gcloud run deploy adrian-laure --source . --region europe-west1 --allow-unauthenticated
```

Cloud Build builds the image from the `Dockerfile`, and Cloud Run serves it on port 8080.
