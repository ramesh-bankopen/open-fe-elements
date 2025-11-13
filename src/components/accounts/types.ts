
export interface BankAccount {
  open_bank_accounts_id: number;
  name: string;
  identifier: string;
  balance: string;
  balance_updated_on: string;
  bank: string;
  partner_banks_id: number;
  logo: string;
  mobile_logo: string;
  link_types_id: number;
  bank_connection_statuses_id: number;
  account_number: string;
  ifsc: string;
  bank_specific_status_id: number | null;
  account_status: AccountStatus;
  updated_at: string;
}
export type AccountStatus = 'active'| 'inactive'  ;
