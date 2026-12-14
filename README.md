# SOLIDWORKS Companion for Odoo

Free Odoo Apps companion draft for PDMPublisher Community.
Target: Odoo 19.0, initially Odoo.sh or on-premise. Locally runtime tested
on December 14, 2026; not submitted to Odoo. No Odoo Online compatibility
claim is made.

The connector continues to run in SOLIDWORKS. This module adds a setup
screen and shortcuts to existing Odoo products, BOMs and their attachments.
It does not identify which records came from PDMPublisher, synchronize
records, collect credentials, or change access rules. Manufacturing users
see its menu. Existing record permissions apply.

## Local preview

1. Start a Docker-compatible engine with Linux container support.
2. In this directory run `docker compose up -d`.
3. Open http://localhost:8069 and create a disposable test database.
4. Enable developer mode, update the Apps list, and install
   **SOLIDWORKS Companion** (technical name `pdmpublisher_bridge`).
5. Give the test user Manufacturing access and open the companion.
6. Stop with `docker compose down`; named volumes preserve test data.

The Compose credentials are for local disposable development only.
PostgreSQL has no published host port; the web port binds to localhost.
The listing HTML can also be opened directly in a browser, although its
Bootstrap layout should be reviewed in Odoo Apps before publication.

## Release checklist

- [ ] Confirm the target Odoo and SOLIDWORKS/PDMPublisher version matrix.
- [x] Install on a clean Odoo 19 database; inspect browser/server errors.
- [x] Exercise each shortcut with an administrator and a Manufacturing user.
- [x] Check restricted users and multi-company visibility for attachments.
- [x] Test module upgrade and uninstall without losing engineering records.
- [ ] Verify guide wording against the actual Windows connector UI.
- [ ] Run a real sample sync and repeat it to check update/duplicate behavior.
- [x] Add four existing documentation images and a manifest cover image.
- [x] Capture the companion itself after runtime verification. Documentation
      examples illustrate the connector; they do not prove this module ran.
- [ ] Review the draft free-use proprietary LICENSE before publication.
      It intentionally does not open-source PDMPublisher or this module.
- [ ] Ask Odoo on ticket 6810393 whether this companion's functionality is
      sufficient and how to present the external installer under link rules.
- [ ] After runtime validation, move beta version 19.0.0.1.0 to an appropriate
      release version such as 19.0.1.0.0.
- [ ] Register the Git repository/19.0 branch on the Odoo Apps upload page.
- [ ] Resolve scan findings and inspect the resulting listing.

Repository: https://github.com/BlueByteSystemsInc/odoo-pdmpublisher

Odoo version branch: `19.0`. This module has not been published to Odoo Apps.

## Local test results (December 14, 2026)

Tested using the official odoo:19.0 image with PostgreSQL 16 and a fresh
pdmpublisher_local_test database. Clean install, upgrade, uninstall and
reinstall completed. Uninstall preserved sample products, BOMs and linked
attachments. Browser checks passed under admin and a Manufacturing user:
the setup screen and all three record-list shortcuts loaded with no
JavaScript page errors. The installer link has the expected official URL.

ORM checks confirmed the app menu is hidden from a basic internal user,
the Manufacturing user sees only its allowed company's products and
attachments, and the attachment shortcut excludes unrelated model records.
Direct access to the other company's product was denied.

This tests the Odoo companion only. It does not verify an end-to-end
SOLIDWORKS/PDMPublisher synchronization or Odoo Apps publication acceptance.
The environment remains available at http://localhost:8069 with database
pdmpublisher_local_test. Default admin/admin is for this localhost-only
disposable test environment. Stop it with `docker compose down`.

The listing and companion now include the official Windows installer link
from src/pdmpublishersolidworks_installation.md:
https://bluebyte.biz/wp-json/slm_custom/downloadpdmpublisher
The endpoint returned HTTP 200 with application/octet-stream when checked.
The external link in the store description still needs Odoo's review under
its external-link restrictions; adding it locally does not establish approval.

## Image sources

Copied unchanged from the local Blue-Byte-Systems-Inc-Help-Center repository:

| Listing asset | Original under images/pdmpublisher/solidworks | Documentation |
| --- | --- | --- |
| connector-settings.png | odoo-relation-settings.png | src/pdmpublishersolidworks_odoo-connector.md |
| property-mapping.png | erp-property-mapping-dialog.png | src/pdmpublishersolidworks_odoo-connector.md |
| sync-review_screenshot.png | erp-odoo-preview-20261021.png | src/pdmpublishersolidworks_erp-sync.md |
| sync-report.png | erp-odoo-report-20261021.png | Help-center image library; post-sync report example |

These are external PDMPublisher screens, not companion screenshots.
The preview and mapping examples use sample data. Images remain unchanged.
The English connector guide requires Odoo 19+ and JSON-2 API access;
the module target and development image have been aligned to Odoo 19.

## Publishing references

- https://apps.odoo.com/apps/vendor-guidelines
- https://apps.odoo.com/apps/faq
- https://apps.odoo.com/apps/upload
- https://www.odoo.com/documentation/19.0/developer/reference/backend/actions.html

Odoo support's December 14, 2026 response permits a free module with a
manifest and license, but does not explicitly approve a documentation-only
listing. Publication eligibility remains subject to Odoo's review.
