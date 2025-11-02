import { createQueryParams } from "@/utils/createQueryParams";
import { IGetAgencyConsultantDepositReportProps } from "../interface";
import { AGetAgencyConsultantDepositReport } from "./api";
import { notificationHandler } from "@/utils/notification";

export async function getAgencyConsultantDepositReport({
  setData,
  setLoading,
  ...params
}: IGetAgencyConsultantDepositReportProps) {
  const queryParams = createQueryParams(params);
  setLoading(true);
  try {
    const res = await AGetAgencyConsultantDepositReport(
      queryParams ? "?" + queryParams : ""
    );
    if (res.status === 200) {
      setData(res);
    }
  } catch (error: any) {
    notificationHandler(error.status);
  } finally {
    setLoading(false);
  }
}
