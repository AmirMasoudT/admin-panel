import { useEffect, useState } from "react";
import { getProvinces } from "../helper/controller";
import { IOptions } from "../interface";

export const useProvinces = (
  postLoading: boolean | undefined,
  onChange: Function | undefined
) => {
  const [provinces, setProvinces] = useState<IOptions[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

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
    getProvinces(setLoading, setProvinces);
  }, [postLoading, loading]);

  return {
    loading,
    provinces,
    handleChange,
  };
};
