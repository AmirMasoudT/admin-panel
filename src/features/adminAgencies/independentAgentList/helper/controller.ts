import { createQueryParams } from "@/utils/createQueryParams";
import { IGetIndependentAgentListProps } from "../interface";
import { AGetIndependentAgentList } from "./api";
import { notificationHandler } from "@/utils/notification";

export async function getIndependentAgentList({
  setData,
  setLoading,
  ...params
}: IGetIndependentAgentListProps) {
  setLoading(true);
  const queryParams = createQueryParams(params);
  try {
    const res = await AGetIndependentAgentList(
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
