import { notificationHandler } from "@/utils/notification";
import { Dispatch } from "react";
import { IAgencyAdminListData, IOptions } from "../interface";
import { AGetAgencyAdminList } from "./api";

export async function getAgencyAdminList(
  setLoading: Dispatch<boolean>,
  setData: Dispatch<IOptions[]>
) {
  try {
    setLoading(true);
    const res = await AGetAgencyAdminList();
    setData(
      res.data.data.map((item: IAgencyAdminListData) => {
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
