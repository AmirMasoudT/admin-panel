import {
  customSuccessNotification,
  notificationHandler,
} from "@/utils/notification";
import { APostRefreshToken, APostToken, APostVerify } from "./api";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { ReadonlyURLSearchParams } from "next/navigation";
import { setSession } from "@/utils/authSessions";

export const sendToken = async (
  body: any,
  setLoading: Function,
  setVerifyData: Function
) => {
  setLoading(true);
  try {
    const res = await APostToken(body);
    setVerifyData(res.data.data);
    setLoading(false);
  } catch (error: any) {
    if (error.statusCode == "400") {
      customSuccessNotification(error.data.UserPhoneNumber[0]);
    } else {
      notificationHandler("400");
    }
    setLoading(false);
  }
};

export const verifyToken = async (
  body: any,
  setLoading: Function,
  setLoginData: Function,
  router: AppRouterInstance | null,
  searchParams: ReadonlyURLSearchParams | null
) => {
  setLoading(true);
  try {
    const res = await APostVerify(body);
    setLoginData(res.data.data);
    await setSession("access_token", res.data.data.access_token);

    if (typeof window !== "undefined" && router && searchParams) {
      const backUrl = searchParams.get("back-url");
      const redirectTo = backUrl ? backUrl : "/";
      router.push(redirectTo);
    }
    // if (typeof window !== "undefined" && router && searchParams) {
    //   const backUrl = searchParams.get("back-url");
    //   const redirectTo = backUrl ? backUrl : "/";
    //   router.push(redirectTo);
    // }
  } catch (error: any) {
    notificationHandler("400");
    setLoading(false);
  } finally {
  }
};

// export const refreshToken = async (body: any) => {
//   try {
//     const res = await APostRefreshToken(body);
//     await setSession("access_token", res.data.data.access_token);
//   } catch (error: any) {}
// };
