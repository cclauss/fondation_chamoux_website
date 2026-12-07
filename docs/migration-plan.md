# WordPress-to-Hugo migration plan

## Scope

Create a French and English Hugo site, using a free theme and running in a
Docker container on a compatible Infomaniak product. Donations and hosting
cost research are excluded at the user's request. The preview is not ready to
replace the old website; see [the migration gaps](todo.md).

## Approach

1. Use the MIT-licensed [Ananke theme](https://github.com/gohugo-ananke/ananke)
   and customize it with the foundation's existing logo and imagery. Check its
   visual fit against the archived site when that site becomes accessible.
2. Provide language-aware navigation and migrate available content and
   documents. Recover the WordPress database/export and archived pages to
   inventory and migrate the remaining pages, translations, URLs and media.
3. Build Hugo in a multi-stage Docker image and serve the output with an
   unprivileged web server. Confirm the production Infomaniak product supports
   Docker, its routing and TLS requirements, and test deployment there.
4. Compare the old and new functionality, record missing items in
   `docs/todo.md`, and verify both languages, routes, redirects, accessibility
   and responsive presentation.
5. After recovering useful content and preserving a backup, remove obsolete
   WordPress files. Do not deploy the preview as a complete replacement until
   its missing content and remaining functionality have been addressed.

## Current limitations

The archive and live website could not be reached from this environment, and
the WordPress database/export is not yet available. The checked-in page cache
contains WordPress errors, so the preview cannot establish content or visual
parity. The WordPress tree remains in the repository for recovery but is
excluded from the Docker image.
