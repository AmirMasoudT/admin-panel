import { notificationHandler } from "@/utils/notification";
import { Dispatch } from "react";
import { IAGetDepositStatusData, IOptions } from "../interface";
import { AGetDepositStatus } from "./api";

export async function getDepositStatus(
  setLoading: Dispatch<boolean>,
  setData: Dispatch<IOptions[]>
) {
  try {
    const res = await AGetDepositStatus();
    setData(
      res.data.data.map((item: IAGetDepositStatusData) => {
        return {
          label: item.value,
          value: String(item.id),
        };
      })
    );
    setLoading(false);
  } catch (error: any) {
    setLoading(false);
    notificationHandler(error.status);
  }
}
