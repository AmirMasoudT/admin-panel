import FetchApi, { TResponse } from "@/utils/FetchApi";

export const AGetPropertyType = async (): Promise<TResponse<any>> => {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/baseInfoes?link=PropertyType`
  );
};
