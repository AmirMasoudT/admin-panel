import { createQueryParams } from "@/utils/createQueryParams";
import { IGetIndependentReportPropertyProps } from "../interface";
import { notificationHandler } from "@/utils/notification";
import { AGetIndependentReportProperty } from "./api";

export async function getIndependentReportProperty({
  setData,
  setLoading,
  ...params
}: IGetIndependentReportPropertyProps) {
  setLoading(true);
  const queryParams = createQueryParams(params);
  try {
    const res = await AGetIndependentReportProperty(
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
