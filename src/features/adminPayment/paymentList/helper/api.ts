import FetchApi from "@/utils/FetchApi";
import { IPaymentListResponse } from "../interface";
import { Response } from "redaxios";

export const AGetPaymentList = async (
  queryParams: string
): Promise<Response<IPaymentListResponse>> => {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/transactions${queryParams}`
  );
};
export const AGetTransactionTypes = async () => {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/transactions/transaction-types`
  );
};
export const AGetTransactionStatuses = async () => {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/transactions/transaction-status`
  );
};
export const AGetPaymentWays = async () => {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/transactions/payment-ways`
  );
};
