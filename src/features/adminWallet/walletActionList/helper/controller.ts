import { notificationHandler } from "@/utils/notification";
import { IGetConsultantWalletActionsProps } from "../interface";
import { AGetConsultantWalletActions } from "./api";
import { createQueryParams } from "@/utils/createQueryParams";

export async function getConsultantWalletActions({
  setData,
  setLoading,
  ...params
}: IGetConsultantWalletActionsProps) {
  const queryParams = createQueryParams(params);
  setLoading(true);
  try {
    const res = await AGetConsultantWalletActions(
      queryParams ? "?" + queryParams : ""
    );
    if (res.status === 200) {
      setData(res?.data?.data);
    }
  } catch (error: any) {
    notificationHandler(error.status);
  } finally {
    setLoading(false);
  }
}
