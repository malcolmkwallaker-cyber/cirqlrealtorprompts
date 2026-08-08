# Cirql Real Estate Skills Catalog

A lightweight, searchable catalog of AI skills created for real estate agents. The project is a single-page static site with no build step or application dependencies.

## Run locally

Open `index.html` in a browser, or serve the folder with any static web server. For example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

The demo access code is `cirql25`.

## Features

- Responsive catalog layout
- Search by skill name, author, or description
- Category filtering
- Lock and unlock flow
- Ready for GitHub Pages or another static host

## Deployment

For GitHub Pages, open the repository's **Settings**, choose **Pages**, and deploy from the repository branch and root folder containing `index.html`.

## Security note

The current access code is stored in browser JavaScript. It is suitable only as a demonstration or convenience gate because anyone can inspect the page source and discover it. Before selling access, replace it with server-side authentication or a hosted membership service that validates each customer securely.
