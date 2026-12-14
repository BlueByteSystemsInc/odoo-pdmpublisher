# SOLIDWORKS Odoo Connector

An Odoo companion for **PDMPublisher Community**, providing a setup guide
and shortcuts to the products, bills of materials and attachments you use
in Odoo.

Synchronization runs in the separately installed PDMPublisher add-in for
SOLIDWORKS. The companion respects existing Odoo permissions and does not
store connector credentials.

![SOLIDWORKS Odoo Connector running in Odoo 19](docs/odoo19-companion.png)

## Features

- Setup instructions for the PDMPublisher Odoo connector.
- Quick access to products and bills of materials.
- A view of attachments linked to products, variants and bills of materials.
- Access for Manufacturing users, subject to existing record permissions.

The shortcuts show all accessible records, not only records synchronized by
PDMPublisher. Synchronization status and reports are available in the Windows
connector, not this companion.

## Requirements

- **Companion:** Odoo 19 on Odoo.sh or on-premise, with Manufacturing installed.
- **Connector:** Windows, SOLIDWORKS and PDMPublisher Community, plus Odoo 19
  or later with JSON-2 external API access and appropriate user permissions.

The companion is a pre-release module, tested locally on Odoo 19. Installing
this companion on Odoo Online has not been verified. See the
[test results](docs/odoo19-test-results.md) for the scope of validation.

## Install the Odoo companion

1. Obtain the `19.0` branch of this repository.
2. Copy `pdmpublisher_bridge` into an Odoo addons directory, or include it in
   your Odoo.sh project, and restart or rebuild the environment.
3. Enable developer mode and open **Apps → Update Apps List**.
4. Search for **SOLIDWORKS Odoo Connector** and install it.
5. Give the intended users Manufacturing access and open **SOLIDWORKS Odoo Connector**.

For a disposable local environment, see [local development](docs/development.md).

## Install and connect PDMPublisher

1. [Download PDMPublisher for SOLIDWORKS](https://bluebyte.biz/wp-json/slm_custom/downloadpdmpublisher).
2. Close SOLIDWORKS and run the Windows MSI installer.
3. Reopen SOLIDWORKS. Under **Tools → Add-Ins**, enable **PDMPublisher
   (SOLIDWORKS)** for the current session and startup.
4. Open **PDMPublisher → Settings → ERP Sync**, select the Odoo connector and
   configure the server URL and API key. Test the connection and save.
5. Follow the companion's setup guide and validate a sample assembly in a
   test database before using production data.

Product information, BOMs, thumbnails and file uploads are handled by the
external connector. See the [PDMPublisher documentation](https://pdmpublisher.com/help/)
for detailed configuration and supported workflows.

## Support

Contact [Blue Byte Systems](mailto:amen@bluebyte.biz) for installation and
connector guidance. When reporting a problem, include your Odoo version,
PDMPublisher version and steps to reproduce it. Do not include API keys or
customer data.

## License

The companion is free to use under its [proprietary license](pdmpublisher_bridge/LICENSE).
Public source availability does not grant unrestricted redistribution rights.
PDMPublisher, SOLIDWORKS and Odoo retain their respective license terms.

## Maintainer documentation

- [Local development](docs/development.md)
- [Odoo 19 test results](docs/odoo19-test-results.md)
- [Release checklist](docs/releasing.md)
- [Screenshot sources](docs/image-sources.md)
