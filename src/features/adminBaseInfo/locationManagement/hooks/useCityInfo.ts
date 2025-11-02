import { Form } from "antd";
import { useEffect, useState } from "react";
import { editCity, postNewCity } from "../helper/controller";
import {
  ICitySettingValues,
  IMapLocation,
  IPlacesData,
  TCityFormMode,
} from "../interface";

export const useCityInfo = () => {
  const [citySettingForm] = Form.useForm();
  const [citySettingFormMode, setCitySettingFormMode] =
    useState<TCityFormMode>("newCity");
  const [placeLocation, setPlaceLocation] = useState<IMapLocation>();
  const [postLoading, setPostLoading] = useState(false);
  const province: ICitySettingValues["provinceSetting"] = Form.useWatch(
    "provinceSetting",
    citySettingForm
  );
  const city: ICitySettingValues["citySetting"] = Form.useWatch(
    "citySetting",
    citySettingForm
  );
  const stateId = province?.value;

  useEffect(() => {
    setPlaceLocation({
      lat: Number(city?.lat) || Number(province?.lat) || 35.700259,
      lng: Number(city?.long) || Number(province?.long) || 51.336607,
    });
  }, [city, province]);

  const onCitySettingSubmit = (value: ICitySettingValues) => {
    if (value.cityFormMode === "newCity") {
      const newCityData = {
        name: value.citySettingInput,
        stateId: value.provinceSetting.value,
        link: value.cityURLInput,
        latitude: placeLocation?.lat,
        longitude: placeLocation?.lng,
      };
      postNewCity(newCityData, setPostLoading, citySettingForm.resetFields);
    }
    if (value.cityFormMode === "editCity") {
      const editedCityData = {
        name: value.citySettingInput,
        stateId: value.provinceSetting.value,
        link: value.cityURLInput,
        latitude: placeLocation?.lat,
        longitude: placeLocation?.lng,
      };
      editCity(value.citySetting.value, editedCityData, setPostLoading);
    }
  };

  const onCitySettingValuesChange = (
    changedValues: Partial<ICitySettingValues>
  ) => {
    const { cityFormMode, citySetting } = changedValues;
    const changedField = Object.keys(
      changedValues
    )[0] as keyof ICitySettingValues;

    const fieldResetMap: Record<keyof ICitySettingValues, string[]> = {
      provinceSetting: ["citySetting", "citySettingInput", "cityURLInput"],
      citySetting: ["citySettingInput", "cityURLInput"],
      cityFormMode: [
        "provinceSetting",
        "citySetting",
        "citySettingInput",
        "cityURLInput",
        "selectSetting",
      ],
      citySettingInput: [],
      cityURLInput: [],
    };
    // Handle field resets
    if (fieldResetMap[changedField]) {
      if (changedField === "citySetting" && citySetting !== undefined) {
        if (citySettingFormMode === "editCity") {
          citySettingForm.setFieldsValue({
            citySettingInput: citySetting.label,
            cityURLInput: citySetting.key,
          });
          return;
        }
      } else if (changedField === "cityFormMode") {
        cityFormMode && setCitySettingFormMode(cityFormMode);
        if (cityFormMode === "editCity") {
          citySettingForm.setFieldsValue({
            citySettingInput: city?.label,
            cityURLInput: city?.key,
          });
          return;
        }
      }

      citySettingForm.resetFields(fieldResetMap[changedField]);
    }
  };

  return {
    stateId,
    citySettingForm,
    citySettingFormMode,
    onCitySettingValuesChange,
    onCitySettingSubmit,
    postLoading,
    setPostLoading,
    placeLocation,
    setPlaceLocation,
  };
};
