import redaxios, { Options, Response } from "redaxios";
import { getSession } from "./authSessions";

export type TResponse<T> = Response<T>;
export type OptionsType = Options;

let defaultOption: any = null;

const loadToken = async () => {
  const encryptedAccess = await getSession("access_token");
  if (encryptedAccess.length > 0) {
    const access = encryptedAccess;
    defaultOption = {
      headers: {
        authorization: `Bearer ${access}`,
      },
    };
  } else {
    defaultOption = null;
  }
};

const get = async (
  link: string,
  Option?: Options | undefined,
  useToken: boolean = true
): Promise<Response<any>> => {
  await loadToken();
  return redaxios.get(link, { ...Option, ...(useToken ? defaultOption : {}) });
};

const post = async (
  link: string,
  body: any,
  Option?: Options | undefined,
  useToken: boolean = true
): Promise<Response<any>> => {
  await loadToken();
  return redaxios.post(link, body, {
    ...Option,
    headers: {
      ...(useToken ? defaultOption?.headers : {}),
      ...Option?.headers,
    },
  });
};

const patch = async (
  link: string,
  body: any,
  Option?: Options | undefined,
  useToken: boolean = true
): Promise<Response<any>> => {
  await loadToken();
  return redaxios.patch(link, body, {
    ...Option,
    headers: {
      ...(useToken ? defaultOption?.headers : {}),
      ...Option?.headers,
    },
  });
};

const put = async (
  link: string,
  body: any,
  Option?: Options | undefined,
  useToken: boolean = true
): Promise<Response<any>> => {
  await loadToken();
  return redaxios.put(link, body, {
    ...Option,
    headers: {
      ...(useToken ? defaultOption?.headers : {}),
      ...Option?.headers,
    },
  });
};

const deleteMethod = async (
  link: string,
  Option?: Options | undefined,
  useToken: boolean = true
): Promise<Response<any>> => {
  await loadToken();
  return redaxios.delete(link, {
    ...Option,
    headers: {
      ...(useToken ? defaultOption?.headers : {}),
      ...Option?.headers,
    },
  });
};

// Exporting all the methods
const FetchApi = {
  get,
  post,
  patch,
  put,
  delete: deleteMethod,
};

export default FetchApi;
