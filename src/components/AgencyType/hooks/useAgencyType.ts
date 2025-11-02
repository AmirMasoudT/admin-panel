import { IOptions } from "@/components/AdminRoles/interface";
import { getAgencyBaseType } from "@/features/adminAgencies/agenciesRegister/helper/controller";
import { useEffect, useState } from "react";

export const useAgencyType = () => {
  const [agencyTypes, setAgencyTypes] = useState<IOptions[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getAgencyBaseType("AgecyType", setLoading, setAgencyTypes);
  }, []);

  return {
    agencyTypes,
    loading,
  };
};
