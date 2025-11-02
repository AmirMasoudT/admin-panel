import { Dispatch } from "react";
import { IAgencyNameList } from "../interface";
import { createQueryParams } from "@/utils/createQueryParams";
import { AGetAgencyNameList } from "./api";
import { notificationHandler } from "@/utils/notification";

export async function getAgencyNameList(
  setData: Dispatch<IAgencyNameList>,
  setLoading: Dispatch<boolean>,
  agencyType?: string
) {
  setLoading(true);
  const queryParams = new URLSearchParams();
  if (agencyType) {
    queryParams.append("agencyType", agencyType);
  }
  try {
    const res = await AGetAgencyNameList(queryParams ? "?" + queryParams : "");
    if (res.status === 200) {
      setData(res?.data);
    }
  } catch (error: any) {
    notificationHandler(error.status);
  } finally {
    setLoading(false);
  }
}
