import FetchApi from "@/utils/FetchApi";
import { Response } from "redaxios";
import { IAgentInfo, ICheckingNumberResponse } from "../interface";

export const ACheckNumberToInsertAgent = async (
  phone: string
): Promise<Response<ICheckingNumberResponse>> => {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/independentRealAgent/check?phoneNumber=${phone}`
  );
};

export const AInsertIndependentAgentPost = async (data: any) => {
  return FetchApi.post(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/independentRealAgent`,
    data
  );
};

export const AGetIndependentAgentById = async (
  id: string
): Promise<Response<IAgentInfo>> => {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/independentRealAgent/${id}`
  );
};

export const AInsertIndependentAgentPut = async (id: string, data: any) => {
  return FetchApi.put(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/independentRealAgent?id=${id}`,
    data
  );
};
