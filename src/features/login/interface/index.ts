export interface IVerifyData {
  mobile: string;
  code: string;
}

export interface ILoginData {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export interface IUserDetail {
  id: number;
  username: string;
  fullname: string;
}
