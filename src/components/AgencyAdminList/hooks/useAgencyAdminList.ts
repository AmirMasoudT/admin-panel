import { useEffect, useState } from "react";
import { IOptions } from "../interface";
import { getAgencyAdminList } from "../helper/controller";

export const useAgencyAdminList = () => {
  const [agencyAdminList, setAgencyAdminList] = useState<IOptions[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getAgencyAdminList(setLoading, setAgencyAdminList);
  }, []);

  return {
    loading,
    agencyAdminList,
  };
};
