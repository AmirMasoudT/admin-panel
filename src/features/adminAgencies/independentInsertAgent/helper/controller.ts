import { notificationHandler, successNotification } from "@/utils/notification";
import { Dispatch } from "react";
import {
  ACheckNumberToInsertAgent,
  AGetIndependentAgentById,
  AInsertIndependentAgentPost,
  AInsertIndependentAgentPut,
} from "./api";

export const checkNumberToInsertAgent = async (phone: string) => {
  try {
    const res = await ACheckNumberToInsertAgent(phone);
    if (res.status === 200) {
      return res?.data?.data;
    }
  } catch (error: any) {
    notificationHandler(error.status);
  }
};

export const insertIndependentAgent = async (
  data: any,
  setLoading: Dispatch<boolean>,
  reset: () => void
) => {
  setLoading(true);
  try {
    const res = await AInsertIndependentAgentPost(data);
    if (res.status === 200) {
      successNotification(res?.data?.data);
      reset();
    }
    setLoading(false);
  } catch (error: any) {
    notificationHandler(error.status);
    setLoading(false);
  }
};

export const getIndependentAgentById = async (
  id: string,
  setValue: any,
  setLoading: Dispatch<boolean>,
  setImageResponse: Dispatch<any>
) => {
  try {
    setLoading(true);
    const res = await AGetIndependentAgentById(id);
    if (res.status === 200) {
      const info = res?.data?.data;
      setValue("name", info.name);
      setValue("familyName", info.familyName);
      setValue("mobileNumber", info.phoneNumber);
      setValue("email", info.email);
      setValue("nationalCode", info.nationalCode);
      setValue("isInactive", info.isDisable);
      setValue("province", { value: String(info.stateId) });
      setValue("city", { value: String(info.cityId) });
      setValue("region", { value: String(info.regionId) });
      setImageResponse(info.cover);
    }
    setLoading(false);
  } catch (error: any) {
    notificationHandler(error.status);
    setLoading(false);
  }
};

export const editIndependentAgent = async (
  id: string,
  data: any,
  setLoading: Dispatch<boolean>,
  router: any
) => {
  setLoading(true);
  try {
    const res = await AInsertIndependentAgentPut(id, data);
    if (res.status === 200) {
      successNotification(res?.data?.data);
      router.replace("/adminAgencies/independentAgentList");
    }
    setLoading(false);
  } catch (error: any) {
    notificationHandler(error.status);
    setLoading(false);
  }
};
