import { createQueryParams } from "@/utils/createQueryParams";
import { IGetOfficeWalletActionListProps } from "../interface";
import { AGetOfficeWalletActionList } from "./api";
import { notificationHandler } from "@/utils/notification";

export async function getOfficeWalletActionList({
  setData,
  setLoading,
  ...params
}: IGetOfficeWalletActionListProps) {
  const queryParams = createQueryParams(params);
  setLoading(true);
  try {
    const res = await AGetOfficeWalletActionList(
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
