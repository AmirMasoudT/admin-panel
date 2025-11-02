import { Dispatch, useEffect, useState } from "react";
import { deleteRegion, getRegions } from "../helper/controller";
import { IOptions } from "../interface";

export const useRegions = (
  cityId: string,
  postLoading: boolean,
  setPostLoading: Dispatch<boolean>,
  reset: Function
) => {
  const [regions, setRegions] = useState<IOptions[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getRegions(setLoading, setRegions, cityId);
  }, [cityId, postLoading]);
  const deleteRegionFunc = (regionId: string) => {
    deleteRegion(setLoading, setPostLoading, regionId, reset);
  };

  return {
    loading,
    regions,
    setRegions,
    deleteRegionFunc,
  };
};
