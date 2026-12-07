# Fondation Benoît Chamoux

This repository contains a **Hugo preview**, not yet a complete replacement
for the old WordPress site. See [migration gaps](docs/todo.md) before deploying.
Donations are not available in the preview.
The [archived site](https://web.archive.org/web/20260511142733/https://fondationchamoux.com)
shows its earlier appearance.

## Build locally

Initialize the pinned MIT-licensed [Ananke theme](https://github.com/gohugo-ananke/ananke):

```sh
git submodule update --init --recursive
hugo server
```

The site requires Hugo Extended 0.171.1. French is at `/` and English is at
`/en/`; edit their content in `content/fr/` and `content/en/`.
Run the local checks with `python -m unittest discover -s tests`.

The preview includes the requested Foundation pages in both languages, shared
navigation and footer, and a client-side search covering each language's pages.
The sponsorship page is informational only; this site does not process payments.

## Build the container

```sh
git submodule update --init --recursive
docker build -t fondation-chamoux .
docker run --rm -p 8080:8080 fondation-chamoux
```

Visit `http://localhost:8080/`. The container serves only generated static
files and listens on port 8080; terminate HTTPS at a reverse proxy. Production
Docker support and deployment steps on the intended Infomaniak product remain
unverified. Do not deploy this incomplete preview as a replacement for the
site. The old `web/` tree is excluded from the image and retained for recovery.
