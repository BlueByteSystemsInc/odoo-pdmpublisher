# Local development

The included Compose configuration runs Odoo 19 and PostgreSQL 16 in a
disposable local environment. It mounts the companion source read-only.

1. Start a Docker-compatible engine with Linux container support.
2. Run `docker compose up -d` from the repository root.
3. Open http://localhost:8069 and create a test database with credentials of
   your choice.
4. Enable developer mode, update the Apps list and install
   **SOLIDWORKS Odoo Connector** (`pdmpublisher_bridge`).
5. Give a test user Manufacturing access and verify the setup screen and
   product, BOM and attachment shortcuts.

The database password in `compose.yaml` is a development-only value.
PostgreSQL is not exposed on a host port, and Odoo binds to localhost.
This configuration is not intended for production deployment.

Stop the environment with `docker compose down`. Named volumes preserve the
test database and Odoo data between runs.

## Validation

Before a release, check installation, upgrade and uninstall against a fresh
database. Exercise the companion as an administrator, a Manufacturing user
and a user without Manufacturing access. Include records from two companies
to verify that company restrictions remain effective.

Use the Windows connector separately to test actual synchronization. The
companion's local tests do not establish end-to-end connector compatibility.
