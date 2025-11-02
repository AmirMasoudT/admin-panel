import { notificationHandler, successNotification } from "@/utils/notification";
import { Dispatch } from "react";
import { ICitiesData, IOptions } from "../interface";
import { ADeleteCity, AGetCities } from "./api";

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
  } else {
    setData([]);
    setLoading(false);
  }
}

export async function deleteCity(
  setLoading: Dispatch<boolean>,
  setPostLoading: Dispatch<boolean>,
  cityId: string,
  reset: Function
) {
  setLoading(true);
  setPostLoading(true);
  try {
    const res = await ADeleteCity(cityId);
    if (res.status === 200) {
      successNotification(res.data.data);
      reset();
    }
    setLoading(false);
    setPostLoading(false);
  } catch (error: any) {
    setLoading(false);
    setPostLoading(false);
    notificationHandler(error.status);
  }
}
