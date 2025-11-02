import { notificationHandler } from "@/utils/notification";
import { Dispatch } from "react";
import { IOptions, IPropertyTypesData } from "../interface";
import { AGetPropertyType } from "./api";

export async function getPropertyType(
  setLoading: Dispatch<boolean>,
  setData: Dispatch<IOptions[]>
) {
  try {
    const res = await AGetPropertyType();
    setData(
      res.data.data.map((item: IPropertyTypesData) => {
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
