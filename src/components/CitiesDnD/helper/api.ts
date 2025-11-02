import FetchApi, { TResponse } from "@/utils/FetchApi";

export const AGetCities = async (id: string): Promise<TResponse<any>> => {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/cities?stateId=${id}`
  );
};

export const ADeleteCity = async (cityId: string): Promise<TResponse<any>> => {
  return FetchApi.delete(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/cities/${cityId}`
  );
};
