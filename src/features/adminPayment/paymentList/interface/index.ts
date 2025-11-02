import { Dispatch } from "react";
export interface IOptions {
  label: string;
  value: string;
}

export interface ITransactionTypesData {
  id: number;
  key: string;
  value: string;
}

export interface ITransactionStatusesData {
  id: number;
  key: string;
  value: string;
}

export interface IPaymentWaysData {
  id: number;
  key: string;
  value: string;
}

export interface ITransactionFilters {
  depositCode?: string;
  invoiceNumber?: string;
  trackId?: string;
  registrantName?: string;
  registrantPhone?: string;
  fromDate?: string;
  toDate?: string;
  Amount?: number;
  TrancationTypeId?: string;
  TrancationStatuseId?: string;
  PaymentWayId?: string;
}
// interface for : getPaymentList props
export interface IGetPaymentListProps extends ITransactionFilters {
  setData: Dispatch<IPaymentListData>;
  setLoading: Dispatch<boolean>;
  PageIndex: number;
  PageSize: number;
}

export interface IPaymentListResponse {
  data: IPaymentListData;
  isSuccess: boolean;
  statusCode: number;
  message: string;
  requestId: string;
}

export interface IPaymentListData {
  items: IPaymentListResponseItems;
  report: IPaymentListReport;
}

export interface IPaymentListResponseItems {
  items: IPaymentListItems[];
  pagination: IPagination;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface IPaymentListItems {
  id: number;
  invoiceNumber: number;
  depositCode: number;
  trackId: any;
  transactionTypeId: number;
  transactionType: string;
  amount: number;
  paymentWayId: number;
  paymentWay: string;
  transactionStatusId: number;
  transactionStatus: string;
  registrantName?: string;
  registrantPhone?: string;
  createdTime: string;
  showInvoiceButton: boolean;
  invoiceDetail: IInvoiceDetail;
}

export interface IInvoiceDetail {
  nationalCode?: string;
  totalAmount: number;
  fee: number;
  amount: number;
  discount: number;
  amountWithDiscount: number;
  sellerData: ISellerData;
}

export interface ISellerData {
  name: string;
  identity: string;
  registrantNumber: string;
  econumicNumber: string;
  address: string;
  postalCode: string;
  phone: string;
}

export interface IPagination {
  count: number;
  pageIndex: number;
  pageSize: number;
  totalPages: number;
}

export interface IPaymentListReport {
  totaAmount: string;
}

export interface ITransactionFormValues {
  code: string;
  paymentType: string;
  paymentTitle: string;
  bankName: string;
  paymentMethod: string;
  paymentNumber: string;
  registerName: string;
  phoneNumber: string;
  fromDate: {
    $D: number;
    $M: number;
    $y: number;
  };
  toDate: {
    $D: number;
    $M: number;
    $y: number;
  };
  receiptNumber: string;
  paymentAmount: string;
  paymentStatus: string;
}
