import { Form } from "antd";
import { useState } from "react";
import { IPlacesData, ISideCitiesValues } from "../interface";

export const useSideCities = () => {
  const [sideCities] = Form.useForm();
  const [postLoading, setPostLoading] = useState(false);
  const stateId = Form.useWatch("provinceSetting", sideCities)?.value;

  const onSideCitiesValuesChange = (
    changedValues: Partial<ISideCitiesValues>
  ) => {};
  return {
    stateId,
    sideCities,
    onSideCitiesValuesChange,
    postLoading,
  };
};
