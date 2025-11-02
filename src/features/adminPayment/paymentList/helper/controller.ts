import { createQueryParams } from "@/utils/createQueryParams";
import {
  IGetPaymentListProps,
  IOptions,
  IPaymentWaysData,
  ITransactionStatusesData,
  ITransactionTypesData,
} from "../interface";
import {
  AGetPaymentList,
  AGetPaymentWays,
  AGetTransactionStatuses,
  AGetTransactionTypes,
} from "./api";
import { notificationHandler } from "@/utils/notification";
import { Dispatch } from "react";

export const getPaymentList = async ({
  setData,
  setLoading,
  ...params
}: IGetPaymentListProps) => {
  setLoading(true);
  const queryParams = createQueryParams(params);
  try {
    const res = await AGetPaymentList(
      queryParams.toString() ? "?" + queryParams : ""
    );
    if (res.status === 200) {
      setData(res.data.data);
    }
    setLoading(false);
  } catch (error: any) {
    notificationHandler(error.status);
    setLoading(false);
  }
};

export const getTransactionTypes = async (
  setLoading: Dispatch<boolean>,
  setData: Dispatch<IOptions[]>
) => {
  setLoading(true);
  try {
    const res = await AGetTransactionTypes();
    if (res.status === 200) {
      setData(
        res.data.data.map((item: ITransactionTypesData) => {
          return {
            label: item.value,
            value: String(item.id),
          };
        })
      );
      setLoading(false);
    }
  } catch (error: any) {
    notificationHandler(error.status);
    setLoading(false);
  }
};

export const getTransactionStatuses = async (
  setLoading: Dispatch<boolean>,
  setData: Dispatch<IOptions[]>
) => {
  setLoading(true);
  try {
    const res = await AGetTransactionStatuses();
    if (res.status === 200) {
      setData(
        res.data.data.map((item: ITransactionStatusesData) => {
          return {
            label: item.value,
            value: String(item.id),
          };
        })
      );
      setLoading(false);
    }
  } catch (error: any) {
    notificationHandler(error.status);
    setLoading(false);
  }
};

export const getPaymentWays = async (
  setLoading: Dispatch<boolean>,
  setData: Dispatch<IOptions[]>
) => {
  setLoading(true);
  try {
    const res = await AGetPaymentWays();
    if (res.status === 200) {
      setData(
        res.data.data.map((item: IPaymentWaysData) => {
          return {
            label: item.value,
            value: String(item.id),
          };
        })
      );
      setLoading(false);
    }
  } catch (error: any) {
    notificationHandler(error.status);
    setLoading(false);
  }
};
