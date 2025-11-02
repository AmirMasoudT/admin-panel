import { createQueryParams } from "@/utils/createQueryParams";
import { IGetDepositReportProps } from "../interface";
import { AGetDepositReportList } from "./api";
import { notificationHandler } from "@/utils/notification";

export async function getDepositReportList({
  setData,
  setLoading,
  setDepositPagination,
  ...params
}: IGetDepositReportProps) {
  setLoading(true);
  const querySearchParams = createQueryParams(params);
  try {
    const res = await AGetDepositReportList(
      querySearchParams.toString() ? "?" + querySearchParams : ""
    );
    if (res.status === 200) {
      setDepositPagination(res.data.data.pagination);
      setData(res.data.data.items);
    }
    setLoading(false);
  } catch (error: any) {
    setLoading(false);
    notificationHandler(error.status);
  }
}
