import FetchApi, { TResponse } from "@/utils/FetchApi";
import {
  IAgencyDetail,
  IAgencyEdit,
  IAgencyRegisterPostData,
  IBaseTypes,
} from "../interface";
import {
  IResponse,
  IResponseData,
  IResponseTwo,
} from "../../agenciesList/interface";

export async function APostAgencyRegister(agencyData: IAgencyRegisterPostData) {
  return FetchApi.post(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/agencies`,
    agencyData
  );
}

export async function ADeleteAgency(agencyId: number) {
  return FetchApi.delete(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/agencies?agencyId=${agencyId}`
  );
}

export async function APostFile(file: any) {
  return FetchApi.post(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/files`,
    file
  );
}

export async function AGetAencyById(
  id: number
): Promise<TResponse<IResponseTwo<IAgencyDetail>>> {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/agencies/${id}`
  );
}

export async function APostRegisterAgency(data: IAgencyRegisterPostData) {
  return FetchApi.post(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/agencies`,
    data
  );
}

export async function APutEditAgency(
  data: IAgencyRegisterPostData,
  id: number
) {
  return FetchApi.put(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/agencies?id=${id}`,
    data
  );
}

export async function AGetBaseType(
  link: string
): Promise<TResponse<IResponseTwo<IBaseTypes[]>>> {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/baseInfoes?link=${link}`
  );
}
