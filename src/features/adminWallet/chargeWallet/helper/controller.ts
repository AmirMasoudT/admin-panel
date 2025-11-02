import {
  customSuccessNotification,
  notificationHandler,
} from "@/utils/notification";
import { IGetWalletInfoProps, IWalletChargeParams } from "../interface";
import { AGetWalletInfo, APostWalletCharge } from "./api";
import { createQueryParams } from "@/utils/createQueryParams";
import { extractErrorMessages } from "@/utils/extractApiErrors";

export async function getWalletInfo({
  setData,
  setLoading,
  userName,
  walletType,
}: IGetWalletInfoProps) {
  setLoading(true);
  try {
    const res = await AGetWalletInfo(userName, walletType);
    if (res.status === 200) {
      setData(res?.data);
    }
  } catch (error: any) {
    if (error.data.data) {
      customSuccessNotification(error.data.data.GeneralError[0]);
    } else {
      notificationHandler(error.status);
    }
    setData(null);
  } finally {
    setLoading(false);
  }
}

export async function walletCharge({
  setErrorsList,
  setLoading,
  setReload,
  ...params
}: IWalletChargeParams) {
  setLoading(true);
  const queryParams = createQueryParams(params);
  try {
    const res = await APostWalletCharge(queryParams ? "?" + queryParams : "");
    if (res.status === 200) {
      setErrorsList([]);
      setReload?.(true);
    }
  } catch (error: any) {
    if (error.data?.data) {
      setErrorsList(extractErrorMessages(error.data.data));
    } else {
      notificationHandler(error.status);
    }
  } finally {
    setLoading(false);
  }
}
