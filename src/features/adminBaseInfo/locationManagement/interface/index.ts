export interface IStatesData {
  id: number;
  name: string;
  link: string;
  location: Location;
}
export interface Location {
  x: number;
  y: number;
}

export interface IMapLocation {
  lat: number;
  lng: number;
}

export interface IPlacesData {
  key: string;
  label: string;
  value: string;
  lat: string;
  long: string;
}

export interface IProvinceSettingValues {
  provinceFormMode: "newProvince" | "editProvince" | "addToList";
  provinceSetting: {
    label: string;
    value: string;
    key: string;
    lat: string;
    long: string;
  };
  provinceSettingInput: string;
  provinceURLInput: string;
}

export type TProvinceFormMode = IProvinceSettingValues["provinceFormMode"];
export type TProvinceFormSetting = IProvinceSettingValues["provinceSetting"];

export interface ICitySettingValues {
  cityFormMode: "newCity" | "editCity" | "addToList";
  provinceSetting: {
    label: string;
    value: string;
    key: string;
    lat: string;
    long: string;
  };
  citySetting: {
    label: string;
    value: string;
    key: string;
    lat: string;
    long: string;
  };
  citySettingInput: string;
  cityURLInput: string;
}

export type TCityFormMode = ICitySettingValues["cityFormMode"];

export interface IMainCitiesValues {
  provinceSetting: {
    label: string;
    value: string;
    key: string;
    lat: string;
    long: string;
  };
  citySetting: {
    label: string;
    value: string;
    key: string;
    lat: string;
    long: string;
  };
}
export interface ISideCitiesValues {
  provinceSetting: {
    label: string;
    value: string;
    key: string;
    lat: string;
    long: string;
  };
  citySetting: {
    label: string;
    value: string;
    key: string;
    lat: string;
    long: string;
  };
}
export interface ICoastalCitiesValues {
  provinceSetting: {
    label: string;
    value: string;
    key: string;
    lat: string;
    long: string;
  };
  citySetting: {
    label: string;
    value: string;
    key: string;
    lat: string;
    long: string;
  };
}

export interface IRegionSettingValues {
  regionFormMode: "newRegion" | "editRegion" | "addToList";
  provinceSetting: {
    label: string;
    value: string;
    key: string;
    lat: string;
    long: string;
  };
  citySetting: {
    label: string;
    value: string;
    key: string;
    lat: string;
    long: string;
  };
  regionSetting: {
    label: string;
    value: string;
    key: string;
    lat: string;
    long: string;
  };
  regionSettingInput: string;
  regionSettingUrlInput: string;
}

export type TRegionFormMode = IRegionSettingValues["regionFormMode"];
