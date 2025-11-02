import { Dispatch } from "react";

export type OptionType = { value: string; label: string };

export interface IBaseTypes {
  id: number;
  key: string;
  value: string;
}

// interface for : agencies edit
export interface IAgencyEdit {
  agencyId: number;
  managerName: string;
  managerNickName: string;
  managerFamilyName: string;
  managerNationalCode: string;
  managerPhoneNumber: string;
  managerPictureId: number;
  licenseHolderName: string;
  licenseHolderFamily: string;
  licenseHolderNationalCode: string;
  licenseHolderPhoneNumber: string;
  licenseNumber: string;
  agencyName: string;
  agencyPhone: string;
  agencyAddress: string;
  stateId: number;
  cityId: number;
  regionId: number;
  licenseFileId: number;
  coverId: number;
}

export interface ICover {
  id: number;
  alt: string;
  title: string;
  image: string;
}

export interface IManager {
  id: number;
  name: string;
  famliy: string;
  nickName: any;
  phoneNumber: string;
  nationalCode: any;
}

export interface IAgencyDetail {
  id: number;
  coverId: number;
  licenseCoverId: any;
  cover: ICover;
  licenseCover: any;
  licenseNumber: string;
  licenseHolderName: string;
  licenseHolderFamily: string;
  licenseHolderPhoneNumber: string;
  licenseHolderNationalCode: string;
  agencyPropertyStatusId: any;
  adminId: number;
  agencyPropertyStatus: any;
  name: string;
  phone: string;
  phone2: string;
  phone3: string;
  cityId: number;
  city: string;
  stateId: number;
  state: string;
  regionId: number;
  region: string;
  managerName: any;
  managerPhoneNumber: any;
  createdTime: string;
  expirationTime: any;
  disabled: boolean;
  adminName: string;
  address: string;
  description: string;
  about: string;
  transactionManagers: string;
  isFavorite: any;
  manager: IManager;
}

// interface for : agency api's
export interface IAgencyActions {
  setLoading: Dispatch<boolean>;
  // set errors list from api
  setErrorsList?: Dispatch<string[]>;
}

// interface for : postAgenciesRegister props
export interface IAgencyRegisterProps extends IAgencyActions {
  registerFields: IAgencyRegisterPostData;
  // reset form fields after register
  reset?: Function;
}

// interface for : deleteAgency props
export interface IAgencyDeleteProps extends IAgencyActions {
  agencyId: number;
}

// interface for : editAgency props
export interface IAgencyEditProps extends IAgencyActions {
  editFields: IAgencyRegisterPostData;
  id: number;
}

// interface for : postAgencyRegister

export interface IAgencyRegisterPostData {
  licenseHolderName: string;
  licenseHolderFamily: string;
  licenseHolderNationalCode: string;
  licenseHolderPhoneNumber: string;
  licenseNumber: string;
  managerName: string;
  managerNickName: string;
  managerFamily: string;
  managerNationalCode: string;
  managerPhoneNumber: string;
  agencyName: string;
  agencyPhone: string;
  agencyAddress: string;
  agencyTypeId: string;
  adminId?: string;
  cityId: string;
  regionId: string;
  coverId: number;
  licensePictureId: number;
  disabled: boolean;
  agencyPhone2: string;
  agencyPhone3: string;
  transactionManagers: string;
  about: string;
  describtion: string;
  isFaviourit: boolean;
}

export interface IAgencyFormValues {
  agencyName: string;
  agencyLicenseNumber: string;
  phone: string;
  phone2?: string;
  phone3?: string;
  agencyLogoImage?: any; // Assuming this is a file or file list
  licenseOwnerName: string;
  licenseOwnerFamily: string;
  licenseOwnerPhone: string;
  licenseOwnerNationalCode: string;
  agencyDepositStatus: string;
  agencyType: string;
  adminName: string;
  managerName: string;
  managerFamily: string;
  managerNickName?: string;
  managerPhoneNumber: string;
  managerNationalCode: string;
  agencyLicenseImage?: any; // Assuming this is a file or file list
  province: { value: string; lable: string; key: string };
  city: { value: string; lable: string; key: string };
  region: { value: string; lable: string; key: string };
  agencyAddress: string;
  agencyDescription?: string;
  aboutAgency?: string;
  managers?: string;
  isInactive: boolean;
  isSelected: boolean;
  isInContract: boolean;
  specialMember: boolean;
}
