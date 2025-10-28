import { LightningElement, api } from 'lwc';

export default class LwcIFrame extends LightningElement {
    // Exposed, design-time configurable properties with defaults
    @api url = '';
    @api height = '900px';
    @api width = '100%';
    @api referrerPolicy = 'no-referrer';
    @api sandbox = '';
    @api title = '';
}
