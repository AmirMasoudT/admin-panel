import { Form } from "antd";
import { useEffect, useState } from "react";
import { editRegion, postNewRegion } from "../helper/controller";
import {
  IMapLocation,
  IPlacesData,
  IRegionSettingValues,
  TRegionFormMode,
} from "../interface";

export const useRegionInfo = () => {
  const [regionSettingForm] = Form.useForm();
  const [regionSettingFormMode, setRegionSettingFormMode] =
    useState<TRegionFormMode>("newRegion");
  const [placeLocation, setPlaceLocation] = useState<IMapLocation>();
  const [postLoading, setPostLoading] = useState(false);

  const province: IRegionSettingValues["provinceSetting"] = Form.useWatch(
    "provinceSetting",
    regionSettingForm
  );
  const city: IRegionSettingValues["citySetting"] = Form.useWatch(
    "citySetting",
    regionSettingForm
  );
  const region: IRegionSettingValues["regionSetting"] = Form.useWatch(
    "regionSetting",
    regionSettingForm
  );

  const stateId = province?.value;
  const cityId = city?.value;

  useEffect(() => {
    setPlaceLocation({
      lat:
        Number(region?.lat) ||
        Number(city?.lat) ||
        Number(province?.lat) ||
        35.700259,
      lng:
        Number(region?.long) ||
        Number(city?.long) ||
        Number(province?.long) ||
        51.336607,
    });
  }, [region, city, province]);
  const onRegionSettingSubmit = (value: IRegionSettingValues) => {
    if (value.regionFormMode === "newRegion") {
      const newRegionData = {
        name: value.regionSettingInput,
        link: value.regionSettingUrlInput,
        latitude: placeLocation?.lat,
        longitude: placeLocation?.lng,
        cityId: value.citySetting.value,
      };
      postNewRegion(
        newRegionData,
        setPostLoading,
        regionSettingForm.resetFields
      );
    }
    if (value.regionFormMode === "editRegion") {
      const editedRegionData = {
        id: value.regionSetting.value,
        name: value.regionSettingInput,
        link: value.regionSettingUrlInput,
        latitude: placeLocation?.lat,
        longitude: placeLocation?.lng,
        cityId: value.citySetting.value,
      };
      editRegion(editedRegionData, setPostLoading);
    }
  };

  const onRegionSettingValuesChange = (
    changedValues: Partial<IRegionSettingValues>
  ) => {
    const { regionFormMode, regionSetting } = changedValues;
    const changedField = Object.keys(
      changedValues
    )[0] as keyof IRegionSettingValues;

    const fieldResetMap: Record<keyof IRegionSettingValues, string[]> = {
      provinceSetting: [
        "citySetting",
        "regionSetting",
        "regionSettingInput",
        "regionSettingUrlInput",
      ],
      citySetting: [
        "regionSetting",
        "regionSettingInput",
        "regionSettingUrlInput",
      ],
      regionSetting: ["regionSettingInput", "regionSettingUrlInput"],
      regionFormMode: [
        "provinceSetting",
        "citySetting",
        "regionSetting",
        "regionSettingInput",
        "regionSettingUrlInput",
      ],
      regionSettingInput: [],
      regionSettingUrlInput: [],
    };

    if (fieldResetMap[changedField]) {
      if (changedField === "regionSetting" && regionSetting !== undefined) {
        if (regionSettingFormMode === "editRegion") {
          regionSettingForm.setFieldsValue({
            regionSettingInput: regionSetting.label,
            regionSettingUrlInput: regionSetting.key,
            regionLatitudeInput: regionSetting.lat,
            regionLongitudeInput: regionSetting.long,
          });
          return;
        }
      } else if (changedField === "regionFormMode") {
        regionFormMode && setRegionSettingFormMode(regionFormMode);
        if (regionFormMode === "editRegion") {
          regionSettingForm.setFieldsValue({
            regionSettingInput: region?.label,
            regionSettingUrlInput: region?.key,
            regionLatitudeInput: region?.lat,
            regionLongitudeInput: region?.long,
          });
          return;
        }
      }
      regionSettingForm.resetFields(fieldResetMap[changedField]);
    }

    // switch (changedField) {
    //   case "provinceSetting":
    //     regionSettingForm.resetFields([
    //       "citySetting",
    //       "regionSettingInput",
    //       "regionSettingUrlInput",
    //     ]);
    //     break;

    //   case "citySetting":
    //     regionSettingForm.resetFields([
    //       "regionSetting",
    //       "regionSettingInput",
    //       "regionSettingUrlInput",
    //     ]);
    //     break;

    //   case "regionSetting":
    //     if (changedValues.regionSetting === undefined) {
    //       regionSettingForm.resetFields([
    //         "regionSettingInput",
    //         "regionSettingUrlInput",
    //         "regionLatitudeInput",
    //         "regionLongitudeInput",
    //       ]);
    //     } else if (regionSettingFormMode === "editRegion") {
    //       regionSettingForm.setFieldsValue({
    //         regionSettingInput: changedValues.regionSetting.label,
    //         regionSettingUrlInput: changedValues.regionSetting.key,
    //         regionLatitudeInput: changedValues.regionSetting.lat,
    //         regionLongitudeInput: changedValues.regionSetting.long,
    //       });
    //     }
    //     break;
    // }
    // if (changedValues.regionSettingFormMode) {
    //   setRegionSettingFormMode(changedValues.regionSettingFormMode);
    //   if (
    //     changedValues.regionSettingFormMode === "newRegion" ||
    //     changedValues.regionSettingFormMode === "addToList"
    //   ) {
    //     regionSettingForm.resetFields([
    //       "provinceSetting",
    //       "citySetting",
    //       "regionSetting",
    //       "regionSettingInput",
    //       "regionSettingUrlInput",
    //     ]);
    //   }
    // }
  };
  return {
    regionSettingForm,
    stateId,
    cityId,
    regionSettingFormMode,
    onRegionSettingValuesChange,
    onRegionSettingSubmit,
    postLoading,
    setPostLoading,
    placeLocation,
    setPlaceLocation,
  };
};
