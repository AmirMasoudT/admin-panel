import { Dispatch } from "react";

export interface ICitiesData {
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

export interface ICitiesDnDProp {
  stateId: string;
  postLoading: boolean;
  setPostLoading: Dispatch<boolean>;
  reset: Function;
}
