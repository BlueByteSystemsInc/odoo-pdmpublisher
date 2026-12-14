# Odoo 19 companion test results

Tested locally on December 14, 2026 using official Odoo 19 and PostgreSQL 16
containers and a disposable test database.

| Check | Result |
| --- | --- |
| Clean installation | Passed |
| Setup screen and installer link | Passed |
| Product, BOM and attachment shortcuts as admin | Passed |
| Same shortcuts as Manufacturing user | Passed |
| Browser JavaScript errors | None observed |
| App menu hidden from basic internal user | Passed |
| Other-company products and attachments excluded | Passed |
| Unrelated model attachments excluded | Passed |
| Direct read of other-company product denied | Passed |
| Module upgrade | Passed |
| Uninstall preserves products, BOMs and sample attachments | Passed |
| Reinstall | Passed |

No module code changes were needed for these checks. The test does not
cover an actual SOLIDWORKS-to-Odoo synchronization, all possible permission
configurations, or marketplace acceptance. The module has not been published
to Odoo Apps.

The companion screenshot is saved alongside this report as
`odoo19-companion.png`.
