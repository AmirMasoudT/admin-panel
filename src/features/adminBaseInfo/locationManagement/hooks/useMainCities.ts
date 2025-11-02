import { Form } from "antd";
import { useState } from "react";
import { IMainCitiesValues, IPlacesData } from "../interface";

export const useMainCities = () => {
  const [mainCities] = Form.useForm();
  const [postLoading, setPostLoading] = useState(false);

  const stateId = Form.useWatch("provinceSetting", mainCities)?.value;

  const onMainCitiesValuesChange = (
    changedValues: Partial<IMainCitiesValues>
  ) => {};
  return {
    stateId,
    mainCities,
    onMainCitiesValuesChange,
    postLoading,
  };
};
