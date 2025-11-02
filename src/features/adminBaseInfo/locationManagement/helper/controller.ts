import { notificationHandler, successNotification } from "@/utils/notification";
import { Dispatch } from "react";
import {
  APostCity,
  APostRegion,
  APostState,
  APutCity,
  APutRegion,
  APutState,
} from "./api";
export async function postNewState(
  data: any,
  setLoading: Dispatch<boolean>,
  reset: () => void
) {
  setLoading(true);
  try {
    const res = await APostState(data);
    if (res.status === 200) {
      successNotification(res.data.data);
      reset();
    }
    setLoading(false);
  } catch (error: any) {
    setLoading(false);
    notificationHandler(error.status);
  }
}
export async function editState(data: any, setLoading: Dispatch<boolean>) {
  setLoading(true);
  try {
    const res = await APutState(data);
    if (res.status === 200) {
      successNotification(res.data.data);
    }
    setLoading(false);
  } catch (error: any) {
    setLoading(false);
    notificationHandler(error.status);
  }
}

export async function postNewCity(
  data: any,
  setLoading: Dispatch<boolean>,
  reset: () => void
) {
  setLoading(true);
  try {
    const res = await APostCity(data);
    if (res.status === 200) {
      successNotification(res.data.data);
      reset();
    }
    setLoading(false);
  } catch (error: any) {
    setLoading(false);
    notificationHandler(error.status);
  }
}

export async function editCity(
  cityId: string,
  data: any,
  setLoading: Dispatch<boolean>
) {
  setLoading(true);
  try {
    const res = await APutCity(cityId, data);
    if (res.status === 200) {
      successNotification(res.data.data);
    }
    setLoading(false);
  } catch (error: any) {
    setLoading(false);
    notificationHandler(error.status);
  }
}

export async function postNewRegion(
  data: any,
  setLoading: Dispatch<boolean>,
  reset: () => void
) {
  setLoading(true);
  try {
    const res = await APostRegion(data);
    if (res.status === 200) {
      successNotification(res.data.data);
      reset();
    }
    setLoading(false);
  } catch (error: any) {
    setLoading(false);
    notificationHandler(error.status);
  }
}

export async function editRegion(data: any, setLoading: Dispatch<boolean>) {
  setLoading(true);
  try {
    const res = await APutRegion(data);
    if (res.status === 200) {
      successNotification(res.data.data);
    }
    setLoading(false);
  } catch (error: any) {
    setLoading(false);
    notificationHandler(error.status);
  }
}
