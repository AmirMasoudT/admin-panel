import { createQueryParams } from "@/utils/createQueryParams";
import { IGetBlackListDepositsProps } from "../interface";
import { AGetBlackListDepostis } from "./api";
import { notificationHandler } from "@/utils/notification";

export async function getBlackListDeposits({
  setData,
  setLoading,
  ...params
}: IGetBlackListDepositsProps) {
  setLoading(true);
  const queryParams = createQueryParams(params);
  try {
    const res = await AGetBlackListDepostis(
      queryParams ? "?" + queryParams : ""
    );
    if (res.status === 200) {
      setData(res?.data);
    }
  } catch (error: any) {
    notificationHandler(error.status);
  } finally {
    setLoading(false);
  }
}
