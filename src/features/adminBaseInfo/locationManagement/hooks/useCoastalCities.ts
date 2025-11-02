import { Form } from "antd";
import { useState } from "react";
import { ICoastalCitiesValues, IPlacesData } from "../interface";

export const useCoastalCities = () => {
  const [coastalCities] = Form.useForm();
  const [postLoading, setPostLoading] = useState(false);
  const stateId = Form.useWatch("provinceSetting", coastalCities)?.value;

  const onCoastalCitiesValuesChange = (
    changedValues: Partial<ICoastalCitiesValues>
  ) => {};
  return {
    stateId,
    coastalCities,
    onCoastalCitiesValuesChange,
    postLoading,
  };
};
