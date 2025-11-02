import FetchApi from "@/utils/FetchApi";

export async function AGetBlackListDepostis(queryParams: string) {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/deposits/balck_list${queryParams}`
  );
}
