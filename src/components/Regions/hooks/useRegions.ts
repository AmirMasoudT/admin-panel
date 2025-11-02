import { useEffect, useState } from "react";
import { getRegions } from "../helper/controller";
import { IOptions } from "../interface";

export const useRegions = (
  cityId: string,
  postLoading: boolean | undefined,
  onChange: Function | undefined
) => {
  const [regions, setRegions] = useState<IOptions[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (selectedValue: any, option: any) => {
    if (!selectedValue || !option) {
      onChange?.(undefined);
      return;
    }

    const lat = option["data-lat"];
    const long = option["data-long"];

    const customValue = {
      value: selectedValue.value,
      key: selectedValue.key,
      label: selectedValue.label,
      lat: lat,
      long: long,
    };
    onChange?.(customValue);
  };

  useEffect(() => {
    if (!cityId) {
      onChange?.(undefined);
      setRegions([]);
      return;
    }

    getRegions(setLoading, setRegions, cityId);
  }, [cityId, postLoading]);

  return {
    loading,
    regions,
    handleChange,
  };
};
