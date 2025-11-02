import { notificationHandler } from "@/utils/notification";
import { Dispatch } from "react";
import { IOptions, IStatesData } from "../interface";
import { AGetStates } from "./api";

export async function getProvinces(
  setLoading: Dispatch<boolean>,
  setData: Dispatch<IOptions[]>
) {
  try {
    const res = await AGetStates();     
    setData(
      res.data.data.map((item: IStatesData) => {
        return {
          key: item.link,
          label: item.name,
          value: String(item.id),
          lat: String(item.location.x),
          long: String(item.location.y),
        };
      })
    );
    setLoading(false);
  } catch (error: any) {
    setLoading(false);
    notificationHandler(error.status);
  }
}
