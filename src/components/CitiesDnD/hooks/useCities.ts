import { Dispatch, useEffect, useState } from "react";
import { deleteCity, getCities } from "../helper/controller";
import { IOptions } from "../interface";

export const useCities = (
  stateId: string,
  postLoading: boolean,
  setPostLoading: Dispatch<boolean>,
  reset: Function
) => {
  const [cities, setCities] = useState<IOptions[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getCities(setLoading, setCities, stateId);
  }, [stateId, postLoading]);
  const deleteCityFunc = (cityId: string) => {
    deleteCity(setLoading, setPostLoading, cityId, reset);
  };

  return {
    loading,
    cities,
    setCities,
    deleteCityFunc,
  };
};
