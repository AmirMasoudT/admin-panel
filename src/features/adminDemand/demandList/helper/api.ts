import FetchApi from "@/utils/FetchApi";
import {
  IDemandListItem,
  IPutDemandListData,
  IResponse,
  IResponseData,
} from "../interface";
import { Response } from "redaxios";

export const AGetDemandList = (
  queryParams: string
): Promise<Response<IResponse<IResponseData<IDemandListItem>>>> => {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/depositrequests${queryParams}`
  );
};

export const APutDemandList = (data: IPutDemandListData) => {
  return FetchApi.put(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/depositrequests`,
    data
  );
};

export const ADeleteDemandList = (id: number) => {
  return FetchApi.delete(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/depositrequests?depositRequestId=${id}`
  );
};
