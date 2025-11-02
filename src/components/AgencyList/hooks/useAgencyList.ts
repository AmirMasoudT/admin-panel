import { useEffect, useState } from "react";
import { IAgencyNameList } from "../interface/index";
import { getAgencyNameList } from "../helper/controller";

export const useAgencyList = (agencyType: string, onChange: any) => {
  const [agencyNameList, setAgencyNameList] =
    useState<IAgencyNameList | null>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getAgencyNameList(setAgencyNameList, setLoading, agencyType);
  }, [agencyType]);

  useEffect(() => {
    onChange?.(undefined);
  }, [agencyType]);

  return {
    agencyNameList,
    loading,
  };
};
