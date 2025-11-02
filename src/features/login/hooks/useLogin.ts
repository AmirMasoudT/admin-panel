import { useEffect, useState } from "react";
import { ILoginData, IVerifyData } from "../interface";
import { sendToken, verifyToken } from "../helper/controller";
import { useForm } from "react-hook-form";
import { loginFormSchema, SLoginForm } from "../interface/schema";
import { GetProps, Input } from "antd";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";

export const useLogin = () => {
  const loginFormValues: SLoginForm = {
    userPhoneNumber: "",
    userOtp: "",
  };

  type OTPProps = GetProps<typeof Input.OTP>;

  const onChange: OTPProps["onChange"] = (text) => {
    setValue("userOtp", text);
  };

  const sharedProps: OTPProps = {
    onChange,
  };

  const router = typeof window !== "undefined" ? useRouter() : null;
  const searchParams = typeof window !== "undefined" ? useSearchParams() : null;

  const [isVerified, setIsVerified] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(false);
  const [verifyData, setVerifyData] = useState<IVerifyData | null>(null);
  const [loginData, setLoginData] = useState<ILoginData | null>(null);

  useEffect(() => {
    if (verifyData != null && isLoading === false) {
      setIsVerified(true);
    }
  }, [verifyData, isLoading]);

  const {
    register,
    formState: { errors },
    handleSubmit,
    getValues,
    setValue,
    watch,
    reset,
  } = useForm<SLoginForm>({
    defaultValues: loginFormValues,
    mode: "onTouched",
    resolver: zodResolver(loginFormSchema),
  });

  const watchOtp = watch("userOtp");

  const editPhoneNumber = () => {
    setIsVerified(false);
    reset();
  };

  const submitHandler = (data: SLoginForm) => {
    if (isVerified) {
      verifyToken(
        { ...verifyData, code: data.userOtp },
        setIsLoading,
        setLoginData,
        router,
        searchParams
      );
    } else {
      sendToken(
        { userPhoneNumber: data.userPhoneNumber },
        setIsLoading,
        setVerifyData
      );
    }
  };

  const resendCode = () => {
    sendToken(
      { userPhoneNumber: getValues("userPhoneNumber") },
      setIsLoading,
      setVerifyData
    );
  };

  useEffect(() => {
    if (watchOtp && watchOtp.length === 6) {
      handleSubmit(submitHandler)();
    }
  }, [watchOtp]);

  return {
    loginFormValues,
    setValue,
    getValues,
    handleSubmit,
    resendCode,
    errors,
    register,
    submitHandler,
    editPhoneNumber,
    isVerified,
    sharedProps,
    isLoading,
  };
};
