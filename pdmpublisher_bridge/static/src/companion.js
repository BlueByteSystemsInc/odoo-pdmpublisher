/** @odoo-module **/

import { Component } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";

export class PublisherCompanion extends Component {
    static template = "pdmpublisher_bridge.Companion";
    static props = ["*"];

    setup() {
        this.action = useService("action");
    }

    openProducts() {
        return this.action.doAction("pdmpublisher_bridge.action_products");
    }

    openBoms() {
        return this.action.doAction("pdmpublisher_bridge.action_boms");
    }

    openAttachments() {
        return this.action.doAction("pdmpublisher_bridge.action_attachments");
    }
}

registry.category("actions").add("pdmpublisher_bridge.companion", PublisherCompanion);
