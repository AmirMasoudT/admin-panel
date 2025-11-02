import { notificationHandler } from "@/utils/notification";
import { Dispatch } from "react";
import { IDepositCategoriesData, IOptions } from "../interface";
import { AGetDepositCategories } from "./api";

export async function getDepositCategories(
  setLoading: Dispatch<boolean>,
  setData: Dispatch<IOptions[]>
) {
  try {
    const res = await AGetDepositCategories();
    setData(
      res.data.data.map((item: IDepositCategoriesData) => {
        return {
          label: item.name,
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
