# Release checklist

The current module is a pre-release for Odoo 19. It has not been published
to Odoo Apps.

- [x] Verify clean installation, upgrade, uninstall and reinstall.
- [x] Exercise the setup screen and all shortcuts as admin and Manufacturing users.
- [x] Verify menu restrictions and company isolation with sample records.
- [x] Include documentation images and a screenshot of the running companion.
- [ ] Confirm the supported SOLIDWORKS and PDMPublisher version matrix.
- [ ] Verify setup instructions against the current Windows connector.
- [ ] Validate a real sample synchronization, including repeat updates.
- [ ] Finalize the license and release version, such as `19.0.1.0.0`.
- [ ] Confirm publication eligibility and the treatment of the external
      Windows installer link with Odoo Apps.
- [ ] Register the repository's `19.0` branch with Odoo Apps.
- [ ] Resolve scan findings and inspect the generated listing.

Odoo generates the listing from `pdmpublisher_bridge/__manifest__.py` and
`pdmpublisher_bridge/static/description/`. The repository README is for
GitHub readers and installation guidance.

The store description currently includes an external installer link.
Odoo's external-link restrictions must be resolved before submission; a
working link does not establish marketplace acceptance.

## References

- [Odoo Apps vendor guidelines](https://apps.odoo.com/apps/vendor-guidelines)
- [Odoo Apps FAQ](https://apps.odoo.com/apps/faq)
- [Submit an app](https://apps.odoo.com/apps/upload)
