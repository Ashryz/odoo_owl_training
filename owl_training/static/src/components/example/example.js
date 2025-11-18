/** @odoo-module **/
import { Component, useState } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { Child } from "../child/child";


export class Example extends Component {
    static template = "owl_training.Example";
    static components = { Child }

    setup(){
    this.state = useState({counter: 0 });
     this.sayHello = 'Hello there!'
    };

    _onDblClick(e){
        alert(this.sayHello);
    };

    _onClick(e){
        this.state.counter ++ ;
    };
}
registry.category("view_widgets").add("example", { component: Example });