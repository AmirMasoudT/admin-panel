import { useEffect, useState } from "react";
import { getRoles } from "../helper/controller";
import { IOptions } from "../interface";

export const useRoles = () => {
  const [roles, setRoles] = useState<IOptions[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getRoles(setLoading, setRoles);
  }, []);

  return {
    loading,
    roles,
  };
};
