import { Dispatch } from "react";
import { AGetTransactionType } from "./api";
import { ITransactionTypes } from "../interface";
import { notificationHandler } from "@/utils/notification";

export async function getTransactionTypes(
  setData: Dispatch<ITransactionTypes>,
  setLoading: Dispatch<boolean>
) {
  setLoading(true);
  try {
    const res = await AGetTransactionType();
    if (res?.status === 200) {
      setData(res?.data);
    }
  } catch (error: any) {
    notificationHandler(error.status);
  } finally {
    setLoading(false);
  }
}
