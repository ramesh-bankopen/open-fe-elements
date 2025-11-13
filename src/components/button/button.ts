import { LitElement, html, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'

@customElement('opm-button')
export class OPMButton extends LitElement {
  @property() label = 'Click Me here'

  static styles = css`
    button {
      background: #6200ea;
      color: white;
      padding: 0.6rem 1.2rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
  `

  render() {
    return html`<button @click=${this._onClick}>${this.label}</button>`
  }

  private _onClick() {
    this.dispatchEvent(new CustomEvent('my-click', { bubbles: true, composed: true }))
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'opm-button': OPMButton
  }
}
