import { UseFormRegisterReturn } from "react-hook-form";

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
export interface IOptions {
  key: string;
  label: string;
  value: string;
  lat: string;
  long: string;
}

export interface IProvincesProps {
  value?: any;
  onChange?: (value: IOptions | null) => void;
  postLoading?: boolean;
  register?: UseFormRegisterReturn<any>;
  [key: string]: any;
}
