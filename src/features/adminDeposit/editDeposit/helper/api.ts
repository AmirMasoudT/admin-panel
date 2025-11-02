import FetchApi, { TResponse } from "@/utils/FetchApi";
import {
  IGetCitiesParams,
  IPropertyDetailRoot,
  IPropertyType,
  IUserInfo,
} from "../interface";
import { Response } from "redaxios";

export async function AGetCategories() {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/depositCategories`
  );
}

export async function AGetPropertyTypes(): Promise<TResponse<IPropertyType>> {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/baseInfoes?link=PropertyType`
  );
}

export async function AGetCityID(city: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/cities?link=${city}`
  );
  return await res.json();
}

export async function AGetCityRegions(cityId: number) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/Regions/Regions?cityId=${cityId}`
  );

  return await res.json();
}

export async function AGetCustomFields(queryParams: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/customFields${queryParams}`
  );

  return await res.json();
}

export async function APostFiles(data: any) {
  return FetchApi.post(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/files`,
    data
  );
}

export async function APDepositRegister(data: any) {
  return FetchApi.post(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/deposits`,
    data
  );
}
export async function APutDeposit(data: any, id: string) {
  return FetchApi.put(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/deposits?id=${id}`,
    data
  );
}

export async function ADFile(id: number) {
  return FetchApi.delete(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/files?id=${id}`
  );
}

export const AGetDepositDetail = (
  depositId: string
): Promise<Response<IPropertyDetailRoot>> => {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/admin/deposits/${depositId}`
  );
};

export const AGetCities = async ({
  key,
  value,
}: IGetCitiesParams): Promise<any> => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/cities?${key}=${value}`
    );
    if (!res.ok) {
      throw new Error();
    }
    let result = await res.json();
    return result;
  } catch (err) {
    console.log(err);
  }
};

export async function AGetUserInfo(): Promise<TResponse<IUserInfo>> {
  return FetchApi.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/agents/Dashboards/user-info`
  );
}
