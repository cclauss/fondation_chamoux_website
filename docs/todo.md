# Migration gaps

This is a preview, not a complete replacement for the WordPress site. The
archive and WordPress database were not available during migration, so this is
not yet a complete inventory.

## Known missing functionality

- **Donations:** omitted as requested. Visitors cannot donate through the Hugo
  preview. Restore a foundation-authorized donation method before expecting
  the site to accept donations.
- **Historical pages and news:** the old site's cached paths include pages,
  news articles, and archives, but the cached responses contain WordPress
  errors. Recover the database/export or archived pages and migrate their
  French and English content, URLs, translations and media.
- **Homepage slider:** the WordPress files include a French image slider; the
  preview uses a static image instead.

## Still to investigate

- Compare navigation, galleries, downloads, contact forms, search and any
  other functionality with the working old site. Determine which were actually
  available to visitors and document and migrate any missing functionality.
- Verify visual fidelity, all redirects, and the production Docker deployment
  on an Infomaniak service that supports containers.
- Remove obsolete WordPress files only after preserving and recovering any
  remaining useful content and media. The retained `web/` tree is not included
  in the container.
