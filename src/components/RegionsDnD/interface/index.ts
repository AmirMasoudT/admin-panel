import { Dispatch } from "react";

export interface IRegionsData {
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
  label: string;
  value: string;
}

export interface IRegionsDnDProp {
  cityId: string;
  postLoading: boolean;
  setPostLoading: Dispatch<boolean>;
  reset: Function;
}
