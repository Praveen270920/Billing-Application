export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerName: string;
  date: string;
  totalAmount: number;
}

export interface RecentInvoicesResponse {
  success: boolean;
  data: Invoice[];
  message?: string;
}

