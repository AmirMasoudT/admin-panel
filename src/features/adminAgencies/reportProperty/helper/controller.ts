import { createQueryParams } from "@/utils/createQueryParams";
import { notificationHandler } from "@/utils/notification";
import { IGetAgencyPropertyReportProps } from "../interface";
import { AGetAgencyConsultanatReport } from "./api";

export async function getAgenciesReport({
  setData,
  setLoding,
  ...params
}: IGetAgencyPropertyReportProps) {
  const queryParams = createQueryParams(params);
  setLoding(true);
  try {
    const res = await AGetAgencyConsultanatReport(
      queryParams ? "?" + queryParams : ""
    );
    if (res.status === 200) {
      setData(res.data);
    }
  } catch (error: any) {
    notificationHandler(error.status);
  } finally {
    setLoding(false);
  }
}
