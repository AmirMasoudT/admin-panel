import FetchApi from "@/utils/FetchApi";
import { Response } from "redaxios";
import { IAgenciesListItem, IResponse, IResponseData } from "../interface";

// get query and add to url
export async function AGetAgenciesList(
  query: string
): Promise<Response<IResponse<IResponseData<IAgenciesListItem>>>> {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/agencies${query}`
  );
}
