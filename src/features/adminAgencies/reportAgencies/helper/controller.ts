import { notificationHandler } from "@/utils/notification";
import { IGetAgenciesReportProps } from "../interface";
import { AGetAgenciesReport } from "./api";
import { createQueryParams } from "@/utils/createQueryParams";

export async function getAgenciesReport({
  setData,
  setReport,
  setLoding,
  ...params
}: IGetAgenciesReportProps) {
  const queryParams = createQueryParams(params);
  setLoding(true);
  try {
    const res = await AGetAgenciesReport(queryParams ? "?" + queryParams : "");
    if (res.status === 200) {
      setData(res.data);
      if (params.pageIndex === 1) {
        setReport(res.data.data.report);
      }
    }
  } catch (error: any) {
    notificationHandler(error.status);
  } finally {
    setLoding(false);
  }
}
