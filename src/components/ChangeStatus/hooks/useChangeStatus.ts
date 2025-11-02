import { IOptions } from "@/components/AdminRoles/interface";
import { getAgencyBaseType } from "@/features/adminAgencies/agenciesRegister/helper/controller";
import { useEffect, useState } from "react";

export const useChangeStatus = () => {
  const [changeStatus, setChangeStatus] = useState<IOptions[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getAgencyBaseType("ChangeStatus", setLoading, setChangeStatus);
  }, []);

  return {
    changeStatus,
    loading,
  };
};
