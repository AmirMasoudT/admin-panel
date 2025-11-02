import { notificationHandler } from "@/utils/notification";
import { Dispatch } from "react";
import { IOptions, IRegionsData } from "../interface";
import { AGetRegions } from "./api";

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
            key: item.link,
            label: item.name,
            value: String(item.id),
            lat: String(item.location.lat),
            long: String(item.location.long),
          };
        })
      );
      setLoading(false);
    } catch (error: any) {
      setLoading(false);
      notificationHandler(error.status);
    } finally {
      setLoading(false);
    }
  } else {
    setData([]);
    setLoading(false);
  }
}
