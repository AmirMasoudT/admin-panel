import { UseFormRegisterReturn } from "react-hook-form";

export interface IRegionsData {
  id: number;
  name: string;
  link: string;
  location: Location;
}

interface Location {
  lat: number;
  long: number;
}
export interface IOptions {
  key: string;
  label: string;
  value: string;
  lat: string;
  long: string;
}

export interface IRegionsProp {
  value?: any;
  onChange?: (value: IOptions | null) => void;
  cityId: string;
  postLoading?: boolean;
  register?: UseFormRegisterReturn<any>;
  [key: string]: any;
}
