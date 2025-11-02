import { notificationHandler, successNotification } from "@/utils/notification";
import { Dispatch } from "react";
import { IOptions, IStatesData } from "../interface";
import { ADeleteState, AGetStates } from "./api";

export async function getProvinces(
  setLoading: Dispatch<boolean>,
  setData: Dispatch<IOptions[]>
) {
  setLoading(true);
  try {
    const res = await AGetStates();
    setData(
      res.data.data.map((item: IStatesData) => {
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
export async function deleteProvince(
  setLoading: Dispatch<boolean>,
  setPostLoading: Dispatch<boolean>,
  stateId: string,
  reset: Function
) {
  setLoading(true);
  setPostLoading(true);
  try {
    const res = await ADeleteState(stateId);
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
