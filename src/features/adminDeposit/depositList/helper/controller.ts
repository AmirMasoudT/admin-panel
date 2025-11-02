import { createQueryParams } from "@/utils/createQueryParams";
import { IGetDepositListProps, IPutDepositData } from "../interface";
import { AGetDepositById, AGetDepositList, APutDeposit } from "./api";
import { Dispatch } from "react";
import { notificationHandler } from "@/utils/notification";

export const getDepositList = async ({
  setData,
  setLoading,
  setDepositListResponse,
  ...params
}: IGetDepositListProps) => {
  setLoading(true);
  const querySearchParams = createQueryParams(params);
  try {
    const res = await AGetDepositList(
      querySearchParams.toString() ? "?" + querySearchParams : ""
    );
    if (res.status === 200) {
      setDepositListResponse(res.data);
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

export const putDeposit = async (
  id: number,
  data: IPutDepositData,
  setLoading: Dispatch<boolean>
) => {
  setLoading(true);
  try {
    const res = await APutDeposit(id, data);
    if (res.status === 200) {
    }
    setLoading(false);
  } catch (error: any) {
    setLoading(false);
  }
};

export const getDepositById = async (
  id: number,
  setData: Dispatch<any>,
  setLoading: Dispatch<boolean>
) => {
  setLoading(true);
  try {
    const res = await AGetDepositById(id);
    if (res.status === 200) {
    }
    setLoading(false);
  } catch (error: any) {
    setLoading(false);
  }
};
