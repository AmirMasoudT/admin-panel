import { useEffect, useState } from "react";

export const useCustomField = (getValues: any, customField: any) => {
  const [customFieldsList, setCustomFieldsList] = useState<any>(
    getValues("fieldValues")
  );
  const index = customFieldsList.findIndex(
    (item: any) => item.id === customField.id
  );

  useEffect(() => {
    setCustomFieldsList(getValues("fieldValues"));
  }, [getValues("fieldValues")]);

  return {
    customFieldsList,
    index
  };
};
