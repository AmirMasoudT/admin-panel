export interface IIndependentInsertAgentProps {
  independentAgentId?: string;
}

export interface ICheckingNumberResponse {
  data: { isAllowed: boolean; userId: number; roleId: number; roleName: any };
}

export interface IIndependentInsertAgentFormValues {
  name?: string;
  familyName?: string;
  mobileNumber?: string;
  province?: { value: string; label: string; key: string };
  city?: { value: string; label: string; key: string };
  region?: { value: string; label: string; key: string };
  phoneNumber?: string;
  email?: string;
  nickName?: string;
  nationalCode?: string;
  address?: string;
  profileImage?: string;
  isInactive?: boolean;
  isSpecial?: boolean;
}

export interface IAgentInfo {
  data: {
    id: number;
    name: string;
    familyName: string;
    nickName: string;
    nationalCode: any;
    phoneNumber: string;
    email: any;
    isDisable: boolean;
    cover: any;
    stateId: any;
    cityId: any;
    regionId: any;
  };
}
