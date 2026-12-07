# WordPress-to-Hugo migration plan

## Outcome

Replace WordPress with a French and English Hugo website that resembles the
[archived site](https://web.archive.org/web/20260511142733/https://fondationchamoux.com),
preserves the foundation's donation methods, and runs in Docker on an
Infomaniak product that supports production containers. Retain the old site
until the replacement and its donation flow have been verified.

The proposed no-cost theme is [Ananke](https://github.com/gohugo-ananke/ananke),
which is MIT-licensed. Verify its Hugo compatibility, multilingual support,
and visual fit against the archived site before adopting a pinned release.
Customize it to match the foundation's branding, layout, navigation and imagery;
choose another free theme if it does not meet these requirements.

## Hosting and cost comparison

The existing service is Infomaniak shared Web Hosting. The production container
requirement rules out a static-only deployment as a substitute. Confirm
container support and the current product names, specifications and prices with
Infomaniak before choosing a service:

| Candidate | Cost model to verify | Comparison with existing hosting |
| --- | --- | --- |
| Existing shared Web Hosting | Current subscription and any renewal fees | Baseline; whether it can run Docker is unverified. If it cannot, it does not satisfy the production requirement. |
| Infomaniak VPS or other Docker-capable server, if offered | Server subscription, storage, backups, traffic and any paid management | Additional server cost if Web Hosting remains in use; otherwise compare its total with the current subscription. The foundation may need to administer the server. |
| Infomaniak Public Cloud instance | Usage-based compute, storage, network, snapshots and associated services | Compare a continuously running instance's monthly total with the current subscription; actual usage and pricing determine the difference. |

**Prices and price differences are not yet verified:** Infomaniak's website
could not be reached from the planning environment. Do not treat either server
option as confirmed available, compatible, cheaper or more expensive. Before
deployment, record official price links and the date checked, billing currency,
region, instance size, hours per month, storage, backups, traffic, taxes,
discounts, and support or administration costs. Compare like-for-like monthly
and annual totals, including any Web Hosting subscription that remains necessary:

`incremental cost = new total recurring cost - current total recurring cost`

Separately identify one-time migration costs, domain and email costs, and any
donation provider or transaction fees. Obtain approval before purchasing or
changing hosting.

## Implementation

1. **Recover and inventory.** Obtain the offered WordPress database/export and
   donation details. Inventory the archived and exported French and English
   pages, posts, URLs, translations, menus, images, galleries, downloads, forms,
   donation methods and other visitor-facing features. Reconcile conflicting or
   missing sources and preserve a separate backup. Keep credentials and donor
   data out of the repository.
2. **Confirm prerequisites.** Verify an Infomaniak product's Docker support,
   deployment model, costs, TLS, domain routing and access. Confirm the
   foundation's existing donation provider, destination, payment methods and
   safe testing procedure. Do not invent payment details or claim parity if
   essential source material is missing.
3. **Create the Hugo site.** Pin Hugo and the theme; migrate public content and
   necessary media, preserving page translations and language relationships.
   Provide translated navigation, language switching, metadata, responsive
   layouts and established URLs or tested redirects. Do not fabricate missing
   translations or content.
4. **Preserve functionality.** Reproduce the verified donation experience in
   both languages using the foundation-authorized provider's supported
   integration. Do not process card data in Hugo or commit secrets. Migrate
   other identified features where feasible, and record confirmed omissions and
   dependencies.
5. **Containerize and deploy.** Build Hugo output in a reproducible multi-stage
   Docker image and serve it with a suitable web server. Configure ports, health
   checks, TLS or reverse-proxy assumptions and redirects for the verified
   hosting product. Document local use, editing, deployment, secrets and
   rollback.
6. **Remove obsolete files.** Once sources are backed up and required content
   and assets have been migrated, remove unneeded WordPress core, plugins,
   themes, cache, legacy runtime files and backups. Verify all retained asset
   references.
7. **Document and verify.** Add `docs/todo.md` listing verified old-site
   functionality absent from the replacement, its impact and next steps;
   distinguish unknowns from confirmed gaps. Test the Hugo build, Docker image,
   both languages, routes, redirects, content, media, responsive presentation
   and accessibility basics. Compare representative pages with the archive.
   Exercise both donation flows in the provider's test mode and confirm the
   live destination without an unauthorized payment. Verify deployment on the
   selected Infomaniak product or disclose any unperformed validation.
8. **Review and ship.** Prepare a pull request describing the migration,
   verified gaps, deployment prerequisites and testing; follow the repository's
   PR template if one exists.

## Current blockers

- The WordPress export and donation provider details have been offered but are
  not yet available in this workspace. Inspected cached pages contain WordPress
  errors rather than usable page content.
- The archived and live sites and Infomaniak documentation were unreachable
  from this environment. Their design, donation flow, product compatibility
  and current prices remain unverified.
- Do not remove the old site or deploy a replacement until the required
  content, donation destination and hosting configuration can be verified.
