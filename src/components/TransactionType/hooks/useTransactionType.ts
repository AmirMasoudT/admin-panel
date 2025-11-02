import { useEffect, useState } from "react";
import { ITransactionTypes } from "../interface";
import { getTransactionTypes } from "../helper/controller";

export const useTransactionType = () => {
  const [transactionTypes, setTransactionTypes] = useState<ITransactionTypes>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getTransactionTypes(setTransactionTypes, setLoading);
  }, []);

  return {
    transactionTypes,
    loading,
  };
};
