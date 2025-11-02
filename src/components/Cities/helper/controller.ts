import { notificationHandler } from "@/utils/notification";
import { Dispatch } from "react";
import { ICitiesData, IOptions } from "../interface";
import { AGetCities } from "./api";

export async function getCities(
  setLoading: Dispatch<boolean>,
  setData: Dispatch<IOptions[]>,
  stateId: string
) {
  setLoading(true);
  if (stateId) {
    try {
      const res = await AGetCities(stateId);
      setData(
        res.data.data.map((item: ICitiesData) => {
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
  } else {
    setData([]);
    setLoading(false);
  }
}
