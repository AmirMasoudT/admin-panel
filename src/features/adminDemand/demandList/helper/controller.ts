import { createQueryParams } from "@/utils/createQueryParams";
import { IGetDemandListProps, IPutDemandListData } from "../interface";
import { ADeleteDemandList, AGetDemandList, APutDemandList } from "./api";
import { Dispatch } from "react";
import { notificationHandler } from "@/utils/notification";

export const getDemandList = async ({
  setData,
  setLoading,
  setDemandListResponse,
  ...params
}: IGetDemandListProps) => {
  setLoading(true);
  const queryParams = createQueryParams(params);
  try {
    const res = await AGetDemandList(
      queryParams.toString() ? "?" + queryParams : ""
    );
    if (res.status === 200) {
      setDemandListResponse(res.data);
      setData(res.data.data.items);
    }
    setLoading(false);
  } catch (error: any) {
    notificationHandler(error.status);
    setLoading(false);
  } finally {
    setLoading(false);
  }
};

export const putDemandList = async (
  data: IPutDemandListData,
  setLoading: Dispatch<boolean>
) => {
  setLoading(true);
  try {
    const res = await APutDemandList(data);
    if (res.status === 200) {
    }
    setLoading(false);
  } catch (error: any) {
    setLoading(false);
  }
};

export const deleteDemandList = async (
  id: number,
  setLoading: Dispatch<boolean>
) => {
  setLoading(true);
  try {
    const res = await ADeleteDemandList(id);
    if (res.status === 200) {
    }
    setLoading(false);
  } catch (error: any) {
    setLoading(false);
  }
};
