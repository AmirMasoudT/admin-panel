import { useEffect, useState } from "react";
import { getPropertyType } from "../helper/controller";
import { IOptions } from "../interface";

export const usePropertyTypes = () => {
  const [propertyTypes, setPropertyTypes] = useState<IOptions[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getPropertyType(setLoading, setPropertyTypes);
  }, []);

  return {
    loading,
    propertyTypes,
  };
};
