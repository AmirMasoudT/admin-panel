import { notificationHandler } from "@/utils/notification";
import { Dispatch } from "react";
import { IOptions, IRolesData } from "../interface";
import { AGetRoles } from "./api";

export async function getRoles(
  setLoading: Dispatch<boolean>,
  setData: Dispatch<IOptions[]>
) {
  try {
    const res = await AGetRoles();
    setData(
      res.data.data.map((item: IRolesData) => {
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
