import { Form } from "antd";
import { useEffect, useState } from "react";
import { editState, postNewState } from "../helper/controller";
import {
  IMapLocation,
  IPlacesData,
  IProvinceSettingValues,
  TProvinceFormMode,
} from "../interface";

export const useProvinceInfo = () => {
  const [provinceSettingForm] = Form.useForm();
  const [provinceSettingFormMode, setProvinceSettingFormMode] =
    useState<TProvinceFormMode>("newProvince");
  const [placeLocation, setPlaceLocation] = useState<IMapLocation>();
  const [postLoading, setPostLoading] = useState(false);
  const province: IProvinceSettingValues["provinceSetting"] = Form.useWatch(
    "provinceSetting",
    provinceSettingForm
  );

  useEffect(() => {
    setPlaceLocation({
      lat: Number(province?.lat) || 35.700259,
      lng: Number(province?.long) || 51.336607,
    });
  }, [province]);

  const onProvinceSettingSubmit = (value: IProvinceSettingValues) => {
    if (value.provinceFormMode === "newProvince") {
      const newStateData = {
        name: value.provinceSettingInput,
        link: value.provinceURLInput,
        latitude: placeLocation?.lat,
        longitude: placeLocation?.lng,
      };
      postNewState(
        newStateData,
        setPostLoading,
        provinceSettingForm.resetFields
      );
    }
    if (value.provinceFormMode === "editProvince") {
      const editedStateData = {
        id: value.provinceSetting.value,
        name: value.provinceSettingInput,
        link: value.provinceURLInput,
        latitude: placeLocation?.lat,
        longitude: placeLocation?.lng,
      };
      editState(editedStateData, setPostLoading);
    }
  };

  const onProvinceSettingValuesChange = (
    changedValues: Partial<IProvinceSettingValues>
  ) => {
    const { provinceFormMode, provinceSetting } = changedValues;
    const changedField = Object.keys(
      changedValues
    )[0] as keyof IProvinceSettingValues;

    const fieldResetMap: Record<keyof IProvinceSettingValues, string[]> = {
      provinceSetting: ["provinceSettingInput", "provinceURLInput"],
      provinceFormMode: [
        "provinceSetting",
        "provinceSettingInput",
        "provinceURLInput",
      ],
      provinceSettingInput: [],
      provinceURLInput: [],
    };

    if (fieldResetMap[changedField]) {
      if (changedField === "provinceSetting" && provinceSetting !== undefined) {
        if (provinceSettingFormMode === "editProvince") {
          provinceSettingForm.setFieldsValue({
            provinceSettingInput: provinceSetting?.label,
            provinceURLInput: provinceSetting?.key,
          });
          return;
        }
      } else if (changedField === "provinceFormMode") {
        provinceFormMode && setProvinceSettingFormMode(provinceFormMode);
        if (provinceFormMode === "editProvince") {
          provinceSettingForm.setFieldsValue({
            provinceSettingInput: province?.label,
            provinceURLInput: province?.key,
          });
          return;
        }
      }
      provinceSettingForm.resetFields(fieldResetMap[changedField]);
    }
  };

  return {
    provinceSettingForm,
    provinceSettingFormMode,
    onProvinceSettingValuesChange,
    onProvinceSettingSubmit,
    postLoading,
    setPostLoading,
    placeLocation,
    setPlaceLocation,
  };
};
