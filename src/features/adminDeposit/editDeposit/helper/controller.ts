import { notificationHandler, successNotification } from "@/utils/notification";
import { message } from "antd";
import { Dispatch } from "react";
import { AGetDepositDetail, AGetUserInfo } from "../helper/api";
import { ICustomFieldsItem, IShowcaseCover } from "../interface";
import {
  ADFile,
  AGetCityID,
  AGetCityRegions,
  AGetCustomFields,
  APDepositRegister,
  APostFiles,
  APutDeposit,
} from "./api";

export async function getCityID(city: string, setCityID: Dispatch<number>) {
  try {
    const res = await AGetCityID(city);
    if (res.data.length === 0) {
      await fetch(`/api/set-cookie?city=${encodeURIComponent("")}`, {
        method: "GET",
        cache: "no-store",
      });
      await fetch(
        `/api/remove-access-token?access_token=${encodeURIComponent("")}`,
        {
          method: "GET",
          cache: "no-store",
        }
      );
      window.location.href = "/";
    } else {
      setCityID(res.data[0].id);
    }
  } catch (err: any) {
    console.log(err);
  }
}

export async function getRegions(cityID: number, setRegions: Dispatch<any>) {
  try {
    const res = await AGetCityRegions(cityID);
    setRegions(
      res.data.map((item: any) => {
        return {
          id: item.id,
          label: item.name,
          value: [item.location.lat, item.location.long].toString(),
        };
      })
    );
  } catch (error: any) {
    notificationHandler(error.status);
  }
}

export async function postFiles(
  data: any,
  setLoading: Dispatch<boolean>,
  setData: Dispatch<number[]>
) {
  setLoading(true);
  try {
    const res = await APostFiles(data);
    if (res.status === 200) {
      setData(res?.data?.data);
    }
    setLoading(false);
  } catch (error: any) {
    setLoading(false);
    notificationHandler(error.status);
  }
}

export async function getCustomFields(
  propertyTypeId: string,
  categoryTypeId: string,
  setCustomFields: Dispatch<ICustomFieldsItem[]>,
  setLoading: Dispatch<boolean>
) {
  setLoading(true);
  try {
    const queryParams = new URLSearchParams();

    if (propertyTypeId) {
      queryParams.append("propertyTypeId", propertyTypeId);
    }

    if (categoryTypeId) {
      queryParams.append("categoryTypeId", categoryTypeId);
    }

    const res = await AGetCustomFields(
      queryParams.toString() ? "?" + queryParams : ""
    );
    if (res.isSuccess) {
      setCustomFields(res.data);
    }
    setLoading(false);
  } catch (error: any) {
    setLoading(false);
    notificationHandler(error.status);
  }
}

export async function postDepositRegister(
  data: any,
  setLoading: Dispatch<boolean>,
  reset: () => void,
  setApiErrors: Dispatch<any>,
  setOpenDepositeDetailModal: Dispatch<boolean>,
  setPostResponse: any,
  setResetPrice: Dispatch<boolean>
) {
  setLoading(true);
  try {
    const res: any = await APDepositRegister(data);
    if (res.status == 200) {
      reset();
      setPostResponse(res.data.data);
      setOpenDepositeDetailModal(true);
      setResetPrice(true);
    }

    setLoading(false);
  } catch (err: any) {
    setLoading(false);
    if (err.status == 400) {
      setApiErrors(err.data.data);
    } else {
      notificationHandler(err.status);
    }
  }
}

export async function getPropertyDetail(
  setLoading: Dispatch<boolean>,
  setData: Dispatch<any>,
  depositId: string,
  setValue: any,
  setLatitude: any,
  setlongitude: any,
  setResponseImage: Dispatch<IShowcaseCover[]>,
  setRegionDisplay: Dispatch<string>
) {
  setLoading(true);
  try {
    const res = await AGetDepositDetail(depositId);
    if (res) {
      setData(res?.data?.data);
      setValue("userName", res?.data?.data?.advertiser?.name as string);
      setValue("nationalCode", res?.data?.data?.advertiser?.nationalCode ?? "");
      setValue(
        "depositCategoryId",
        res?.data?.data?.category === "buy"
          ? "6"
          : res?.data?.data?.category === "rent"
          ? "7"
          : "0"
      );
      setResponseImage(res?.data?.data?.images);
      setValue("title", res?.data?.data?.title as string);
      setValue("provinceId", { value: String(res?.data?.data?.stateId) });
      setValue("cityId", { value: String(res?.data?.data?.cityId) });
      setValue("regionId", { value: String(res?.data?.data?.regionId) });
      setValue("propertyTypeId", String(res?.data?.data?.propertyTypeId));
      setValue("price", res?.data?.data?.price?.price as string);
      setValue("rentPrice", res?.data?.data?.price?.price as string);
      setRegionDisplay(res?.data?.data?.region?.name ?? "");
      setValue("rentalPrice", res?.data?.data?.price?.rentalPrice as string);
      setValue("mainStreet", (res?.data?.data?.mainStreet).trim());
      setValue("description", res?.data?.data?.description ?? "");
      setLatitude(res?.data?.data?.location?.latitude as number);
      setlongitude(res?.data?.data?.location?.longitude as number);
      setLoading(false);
    }
  } catch (error: any) {
    setLoading(false);
  }
}

export async function putDepositData(
  setLoading: Dispatch<boolean>,
  setResponse: Dispatch<any>,
  data: any,
  id: string,
  setApiErrors: Dispatch<any>,
  router: any
) {
  setLoading(true);
  try {
    const res = await APutDeposit(data, id);

    if (res.status == 200) {
      res.data.data && router.replace(`/adminDeposit/depositList`);
      setResponse(res.data.data);
      successNotification("ویرایش با موفقیت انجام شد");
    }

    setLoading(false);
  } catch (err: any) {
    setLoading(false);
    if (err.status == 400) {
      setApiErrors(err.data.data);
    } else {
      notificationHandler(err.status);
    }
  }
}

export async function deleteFile(
  id: number,
  setLoading: Dispatch<boolean>,
  setDeleteFileResponse: any,
  setImages: any,
  setResponseImage: any
) {
  setLoading(true);
  try {
    const res = await ADFile(id);
    if (res?.status === 200) {
      setDeleteFileResponse(res.status);
      setResponseImage((prevState: IShowcaseCover[]) =>
        prevState.filter((image: IShowcaseCover) => image.id !== id)
      );
      setImages((prevState: number[]) =>
        prevState.filter((image: number) => image !== id)
      );
    }

    setLoading(false);
  } catch (error: any) {
    message.error("خطا در حذف تصویر ملک");
    setLoading(false);
  }
}

export async function getUserInfo(
  setUserInfo: Dispatch<any>,
  setLoading: Dispatch<boolean>
) {
  setLoading(true);
  try {
    const userInfo = await AGetUserInfo();
    setUserInfo(userInfo?.data);
    setLoading(false);
  } catch (error: any) {
    notificationHandler(String(error.status));
    setLoading(false);
  }
}
