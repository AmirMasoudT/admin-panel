import ErrorMessage from "@/components/ErrorMessage/ErrorMessage";
import { Card, Form, Input } from "antd";
import { FieldErrors, UseFormSetValue } from "react-hook-form";
import { CiMobile2 } from "react-icons/ci";
import { SLoginForm } from "../interface/schema";
import LoginButton from "./LoginButton";

interface Props {
  setValue: UseFormSetValue<SLoginForm>;
  errors: FieldErrors<SLoginForm>;
  isLoading: boolean;
}

const LoginBox = ({ setValue, errors, isLoading }: Props) => {
  return (
    <Card className="w-full h-fit flex [&_.ant-card-body]:flex [&_.ant-card-body]:flex-col [&_.ant-card-body]:gap-4 [&_.ant-card-body]:items-center align-middle">
      <h1 className={"text-2xl text-gray-500 font-semibold"}>
        ورود به حساب کاربری
      </h1>
      <h2 className={"text-gray-500 font-semibold"}>
        برای ادامه شماره موبایل خود را وارد کنید.
      </h2>
      <Form.Item className="w-full mb-0" name="phoneNumber">
        <Input
          onChange={(e: any) =>
            setValue("userPhoneNumber", e.target.value, {
              shouldValidate: true,
            })
          }
          size="large"
          className="[&_input]:text-left"
          placeholder="09121234567"
          suffix={<CiMobile2 size={30} />}
        />
      </Form.Item>
      {errors.userPhoneNumber && (
        <ErrorMessage err={`${errors.userPhoneNumber.message}`} />
      )}
      <LoginButton btnText="تایید و ادامه" isLoading={isLoading} />
      <span className={"font-semibold text-xs sm:text-sm md:text-md"}>
        ورود شما به معنی پذیرش{" "}
        <span className={"text-blue-500 text-[16px] cursor-pointer"}>
          قوانین و مقررات{" "}
        </span>{" "}
        سایت دلتا است.
      </span>
    </Card>
  );
};

export default LoginBox;
