import { notificationHandler, successNotification } from "@/utils/notification";
import { Dispatch } from "react";
import { IOptions, IRegionsData } from "../interface";
import { ADeleteRegion, AGetRegions } from "./api";

export async function getRegions(
  setLoading: Dispatch<boolean>,
  setData: Dispatch<IOptions[]>,
  cityId: string
) {
  setLoading(true);
  if (cityId) {
    try {
      const res = await AGetRegions(cityId);
      setData(
        res.data.data.map((item: IRegionsData) => {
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

export async function deleteRegion(
  setLoading: Dispatch<boolean>,
  setPostLoading: Dispatch<boolean>,
  regionId: string,
  reset: Function
) {
  setLoading(true);
  setPostLoading(true);
  try {
    const res = await ADeleteRegion(regionId);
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
