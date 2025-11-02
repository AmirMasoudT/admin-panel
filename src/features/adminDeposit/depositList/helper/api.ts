import FetchApi from "@/utils/FetchApi";
import { Response } from "redaxios";
import {
  IDepositListItem,
  IPutDepositData,
  IResponse,
  IResponseData,
} from "../interface";

export const AGetDepositList = (
  queryParams: string
): Promise<Response<IResponse<IResponseData<IDepositListItem>>>> => {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/deposits${queryParams}`
  );
};

export const APutDeposit = (id: number, data: IPutDepositData) => {
  return FetchApi.put(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/deposits?id=${id}`,
    data
  );
};

export const AGetDepositById = (id: number) => {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/deposits/${id}`
  );
};
