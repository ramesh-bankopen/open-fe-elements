import { LitElement, css, html, unsafeCSS } from 'lit'
import { customElement } from 'lit/decorators.js'
import tailwind from '../../tailwind.css?inline'
import type { BankAccount } from './types'

@customElement('opm-accounts')
export class OPMAccounts extends LitElement {

  data: BankAccount[] = [
    {
      open_bank_accounts_id: 1,
      name: 'Ramesh',
      identifier: 'ICICI-001',
      balance: '₹1,25,340.50',
      balance_updated_on: '2025-11-12',
      bank: 'ICICI Bank',
      partner_banks_id: 11,
      logo: 'https://open-frontend-bucket.s3.ap-south-1.amazonaws.com/banks/icons/png/ICICI_Bank_Icon-2x.png',
      mobile_logo: '',
      link_types_id: 1,
      bank_connection_statuses_id: 1,
      account_number: '****1234',
      ifsc: 'ICIC0001234',
      bank_specific_status_id: null,
      account_status: 'active',
      updated_at: '2025-11-12T10:00:00Z',
    },
    {
      open_bank_accounts_id: 2,
      name: 'Rakesh',
      identifier: 'HDFC-002',
      balance: '₹75,120.00',
      balance_updated_on: '2025-11-10',
      bank: 'HDFC Bank',
      partner_banks_id: 22,
      logo: 'https://open-frontend-bucket.s3.amazonaws.com/banks/icons/HDFC_Bank_Icon.svg',
      mobile_logo: '',
      link_types_id: 1,
      bank_connection_statuses_id: 1,
      account_number: '****5678',
      ifsc: 'HDFC0005678',
      bank_specific_status_id: null,
      account_status: 'inactive',
      updated_at: '2025-11-10T10:00:00Z',
    },

  ]

 render() {
  return html`
    <div class="min-h-screen py-10 px-6">
      <h3 class="font-bold mb-5 text-gray-900">My Bank Accounts</h3>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        ${this.data.map(
          (account) => html`
            <div
              class="bg-white rounded-2xl shadow-sm border border-[#ebe6e7] hover:shadow-lg hover:scale-[1.02] transition-all duration-300 overflow-hidden"
            >
              <!-- Bank Header -->
              <div class="flex items-center gap-4 px-6 pt-5 pb-0">
                <div class="border border-[#eaeaea] rounded-2xl p-1">
                  <img
                    src=${account.logo}
                    alt=${account.bank}
                    class="w-10 h-10 object-contain"
                  />
                </div>

                <div>
                  <div class="font-semibold text-lg text-gray-900 leading-tight mb-1">
                    ${account.name}
                  </div>
                  <div
                    class="text-xs font-medium text-[#000] bg-[#dedede] w-fit rounded-md py-0.5 px-1"
                  >
                    ${account.identifier}
                  </div>
                </div>
              </div>

              <!-- Account Details -->
              <div class="p-6 text-gray-700 pt-4">
                <div class="text-sm mb-2">
                  <span class="font-medium text-gray-600">Account No:</span>
                  ${account.account_number}
                </div>
                <div class="text-sm">
                  <span class="font-medium text-gray-600">IFSC:</span>
                  ${account.ifsc}
                </div>

                <div class="mt-4 flex justify-between items-end">
                  <div>
                    <div
                      class="text-2xl font-bold tracking-tight ${account.account_status === 'active'
                        ? 'text-emerald-600'
                        : 'text-gray-500'}"
                    >
                      ${account.balance}
                    </div>
                    <div class="text-xs text-gray-400 mt-1">
                      Updated: ${account.balance_updated_on}
                    </div>
                  </div>

                  <span
                    class="text-xs font-semibold px-3 py-1 rounded-full capitalize
                    ${account.account_status === 'active'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-gray-200 text-gray-700'}"
                  >
                    ${account.account_status}
                  </span>
                </div>
              </div>
            </div>
          `
        )}
      </div>
    </div>
  `;
}


  static styles = [
    unsafeCSS(tailwind),
    css`
      :host {
        background-color: #f9fafb;
        display: block;
      }
    `,
  ]
}

declare global {
  interface HTMLElementTagNameMap {
    'opm-accounts': OPMAccounts
  }
}
