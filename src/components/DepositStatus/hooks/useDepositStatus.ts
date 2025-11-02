import { useEffect, useState } from "react";
import { getDepositStatus } from "../helper/controller";
import { IOptions } from "../interface";

export const useDepositStatus = () => {
  const [depositStatus, setDepositStatus] = useState<IOptions[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getDepositStatus(setLoading, setDepositStatus);
  }, []);

  return {
    loading,
    depositStatus,
  };
};
