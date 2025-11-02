import FetchApi, { TResponse } from "@/utils/FetchApi";

export const AGetRegions = async (id: string): Promise<TResponse<any>> => {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/Regions/Regions?cityId=${id}`
  );
};

export const ADeleteRegion = async (
  regionId: string
): Promise<TResponse<any>> => {
  return FetchApi.delete(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/regions?regionId=${regionId}`
  );
};
