import { useEffect, useState } from "react";
import { IOptions } from "../interface";
import { getDepositCategories } from "../helper/controller";

export const useDepositCategories = () => {
  const [depositCategories, setDepositCategories] = useState<IOptions[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getDepositCategories(setLoading, setDepositCategories);
  }, []);

  return {
    loading,
    depositCategories,
  };
};
