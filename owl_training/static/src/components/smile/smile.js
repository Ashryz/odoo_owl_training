/** @odoo-module **/

import { Component, useState, onMounted, onWillUnmount } from "@odoo/owl";
import { registry } from "@web/core/registry";


export class SmileFace extends Component {
    static template = "smile_face_template";

    setup() {
        this.state = useState({
            angry: false,
            seconds: 0
        });

        let timer = null;

        onMounted( () => {
            timer = setInterval( () => {
                this.state.seconds += 1;
                if (this.state.seconds >= 60){
                    this.state.angry = true;
                }
            }, 1000);
        });

        onWillUnmount( () => {
            if(timer){
                clearInterval(timer);
            }
        });
    };

    onClickSmileFace(e){
        alert(this.state.angry ? "Too late! 😡 Back to work!" : "Keep going! 😄");
    };
}
registry.category("view_widgets").add("smileFace", { component: SmileFace});