import { useEffect, useState } from "react";
import { getCities } from "../helper/controller";
import { IOptions } from "../interface";

export const useCities = (
  stateId: string,
  postLoading: boolean | undefined,
  onChange: Function | undefined
) => {
  const [cities, setCities] = useState<IOptions[]>([]);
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
    if (!stateId) {
      onChange?.(undefined);
      setCities([]);
      return;
    }

    getCities(setLoading, setCities, stateId);
  }, [stateId, postLoading]);

  return {
    loading,
    cities,
    handleChange,
  };
};
