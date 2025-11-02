"use client";
import { useLogin } from "../hooks/useLogin";
import LoginBox from "./LoginBox";
import OtpBox from "./OtpBox";

const LoginContent = () => {
  const {
    handleSubmit,
    submitHandler,
    isVerified,
    setValue,
    getValues,
    editPhoneNumber,
    errors,
    sharedProps,
    isLoading,
    resendCode,
  } = useLogin();
  return (
    <form onSubmit={handleSubmit(submitHandler)}>
      {!isVerified ? (
        <>
          <LoginBox isLoading={isLoading} errors={errors} setValue={setValue} />
        </>
      ) : (
        <>
          <OtpBox
            resendHandler={resendCode}
            isLoading={isLoading}
            sharedProps={sharedProps}
            errors={errors}
            getValues={getValues}
            setValue={setValue}
            editPhoneNumber={editPhoneNumber}
          />
        </>
      )}
    </form>
  );
};

export default LoginContent;
