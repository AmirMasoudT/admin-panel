export interface IPropertyCustomField {
  type: any;
  key: string;
  value: string;
}

// REGION OPTION

export interface IRegionOption {
  id: number;
  value: [number, number];
  label: string;
}

//  CATEGORIES

export interface ICategories {
  data: ICategoriesItem[];
  isSuccess: boolean;
  statusCode: number;
  message: string;
  requestId: string;
}

export interface ICategoriesItem {
  id: number;
  name: string;
  link: string;
}

export interface IOptions {
  value: number;
  label: string;
  key?: string;
}

// PROPERTY TYPE

export interface IPropertyType {
  data: IPropertyTypeItem[];
}

export interface IPropertyTypeItem {
  id: number;
  key: string;
  value: string;
}

// Fields

export interface IRegisterDeposit {
  title: string;
  cityId: number;
  regionId: number;
  address: string;
  coverId: number;
  images: number[];
  depositCategoryId: number;
  propertyTypeId: number;
  description: string;
  fieldValues: IFieldValue[];
  location: ILocation;
  price: IPrice;
}

export interface IFieldValue {
  id: number;
  value: string;
  optionId: number;
}

export interface ILocation {
  latitude: number;
  longitude: number;
}

export interface IPrice {
  price: number;
  rentalPrice: number;
}

// CUSTOM FIELDS

export interface ICustomFields {
  data: ICustomFieldsItem[];
  isSuccess: boolean;
  statusCode: number;
  message: string;
  requestId: string;
}

export interface ICustomFieldsItem {
  name: string;
  id: number;
  required: boolean;
  customFieldType: string;
  options: ICustomFieldsOption[];
}

export interface ICustomFieldsOption {
  value: number;
  text: string;
}

export interface IShowcaseCover {
  alt: string;
  title: string;
  id: number;
  image: string;
}

export interface IPropertyDetailRoot {
  data: IPropertyDetail;
}

export interface IPropertyDetail {
  id: number;
  code: string;
  category: string;
  propertyTypeId: number;
  regionId: number;
  cityId: number;
  stateId: number;
  abstract: string;
  title: string;
  mainStreet: string;
  createdDate: string;
  isFavorite: boolean;
  location: ILocation;
  description: string;
  cover: IShowcaseCover;
  region: IRegion;
  price: IPropertyDetailPrice;
  images: IShowcaseCover[];
  places: IPropertyDetailPlaces[];
  agency: IPropertyDetailAgency;
  advertiser: IAdvertiser;
  customFields: Field[];
  relatedProperties: IRelatedProperty[];
}

export interface IAdvertiser {
  type: string;
  id: number;
  name: string;
  phoneNumber: string;
  nationalCode: string;
  role: string;
  nickName: string;
  point: number;
  cover: IShowcaseCover;
}

export interface IPropertyDetailAgency {
  id: number;
  name: string;
  phone: string;
  point: number;
  cover: IShowcaseCover;
}

export interface Field {
  type?: string;
  key: string;
  value: string;
}

export interface IPropertyDetailPrice {
  id: number;
  price: string;
  pricePerMeter: string;
  rentalPrice: string;
}

export interface IPropertyDetailAgent {
  id: number;
  name: string;
  role: string;
  cover: IShowcaseCover;
  phoneNumber: string;
}

export interface IRelatedProperty {
  id: number;
  cover: IShowcaseCover;
  title: string;
  customFields: Field[];
  price: any;
}

export interface IRegion {
  id: number;
  name: string;
  code: number;
  city: string;
}

export interface IPropertyDetailPlaces {
  groupName: string;
  places: { title: string }[];
}

export interface IGetCitiesParams {
  key: "stateId" | "cityId" | "name" | "link";
  value: string;
}

export interface IShowcaseCover {
  alt: string;
  title: string;
  id: number;
  image: string;
}

export interface IUserInfo {
  data: IUserInfoDetail;
}

export interface IUserInfoDetail {
  fullName: string;
  name: string;
  familyName: string;
  nickName: string;
  phoneNumber: string;
  nationalCode: string;
  role: string;
  status: boolean;
  avatar: IShowcaseCover;
  agencies: string;
}
