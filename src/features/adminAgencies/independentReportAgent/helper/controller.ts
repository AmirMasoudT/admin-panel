import { createQueryParams } from "@/utils/createQueryParams";
import { IGetIndependentReportAgentProps } from "../interface";
import { AGetIndependentReportAgent } from "./api";
import { notificationHandler } from "@/utils/notification";

export async function getIndependentReportAgent({
  setData,
  setLoading,
  ...params
}: IGetIndependentReportAgentProps) {
  setLoading(true);
  const queryParams = createQueryParams(params);
  try {
    const res = await AGetIndependentReportAgent(
      queryParams ? "?" + queryParams : ""
    );
    if (res.status === 200) {
      setData(res.data);
    }
  } catch (error: any) {
    notificationHandler(error.status);
  } finally {
    setLoading(false);
  }
}
