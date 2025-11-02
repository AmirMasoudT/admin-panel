import { Dispatch, useEffect, useState } from "react";
import { deleteProvince, getProvinces } from "../helper/controller";
import { IOptions } from "../interface";

export const useProvinces = (
  postLoading: boolean,
  setPostLoading: Dispatch<boolean>,
  reset: Function
) => {
  const [provinces, setProvinces] = useState<IOptions[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  useEffect(() => {
    getProvinces(setLoading, setProvinces);
  }, [postLoading]);
  const deleteProvinceFunc = (stateId: string) => {
    deleteProvince(setLoading, setPostLoading, stateId, reset);
  };
  return {
    loading,
    provinces,
    setProvinces,
    deleteProvinceFunc,
  };
};
