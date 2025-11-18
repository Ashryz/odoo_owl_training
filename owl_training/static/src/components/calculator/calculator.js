/** @odoo-module **/

import { Component, useState } from "@odoo/owl";
import { registry } from "@web/core/registry";

export class Calculator extends Component{
    static template = "calculator_widget_template";

    setup(){
        this.state = useState({
            num1: 0,
            num2: 0
        });
    }

    get result(){
        return Number(this.state.num1) + Number(this.state.num2);
    }
}
registry.category("view_widgets").add("calculator", { component: Calculator});