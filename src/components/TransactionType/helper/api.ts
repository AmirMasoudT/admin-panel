import FetchApi from "@/utils/FetchApi";

export async function AGetTransactionType() {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/wallets/transaction-types`
  );
}
