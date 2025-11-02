import FetchApi, { TResponse } from "@/utils/FetchApi";

export const AGetAgencyAdminList = async (): Promise<TResponse<any>> => {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/agencies/admin-list`
  );
};
