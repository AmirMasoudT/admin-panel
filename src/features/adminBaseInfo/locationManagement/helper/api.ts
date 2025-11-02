import FetchApi, { TResponse } from "@/utils/FetchApi";

export const APostState = async (data: any): Promise<TResponse<any>> => {
  return FetchApi.post(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/states`,
    data
  );
};
export const APutState = async (data: any): Promise<TResponse<any>> => {
  return FetchApi.put(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/states`,
    data
  );
};

export const APostCity = async (data: any): Promise<TResponse<any>> => {
  return FetchApi.post(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/cities`,
    data
  );
};

export const APutCity = async (
  cityId: string,
  data: any
): Promise<TResponse<any>> => {
  return FetchApi.put(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${
      process.env.NEXT_PUBLIC_API_VERSION
    }/admin/cities/${Number(cityId)}`,
    data
  );
};

export const APostRegion = async (data: any): Promise<TResponse<any>> => {
  return FetchApi.post(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/regions`,
    data
  );
};
export const APutRegion = async (data: any): Promise<TResponse<any>> => {
  return FetchApi.put(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/regions`,
    data
  );
};
