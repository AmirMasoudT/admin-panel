import { Button, Card, Form, Input } from "antd";
import { useOtp } from "../hooks/useOtp";
import LoginButton from "./LoginButton";
import {
  FieldErrors,
  UseFormGetValues,
  UseFormSetValue,
} from "react-hook-form";
import { SLoginForm } from "../interface/schema";
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage";

interface Props {
  editPhoneNumber: () => void;
  errors: FieldErrors<SLoginForm>;
  setValue: UseFormSetValue<SLoginForm>;
  getValues: UseFormGetValues<SLoginForm>;
  sharedProps: any;
  isLoading: boolean;
  resendHandler: () => void;
}

const OtpBox = ({
  getValues,
  editPhoneNumber,
  errors,
  setValue,
  isLoading,
  resendHandler,
}: Props) => {
  const { displayValue, handleInputChange, time, setTime, formatTime } =
    useOtp(setValue);
  return (
    <Card className="w-full h-fit flex [&_.ant-card-body]:flex [&_.ant-card-body]:flex-col [&_.ant-card-body]:gap-4 [&_.ant-card-body]:items-center align-middle">
      <h1 className={"text-2xl text-gray-500 font-semibold"}>
        کد تایید را وارد کنید
      </h1>
      <h2 className={"text-gray-500 font-semibold"}>
        کد تایید به شماره {getValues("userPhoneNumber")} پیامک شد.
      </h2>
      <Form.Item name="otp">
        <Input.OTP
          dir="ltr"
          style={{ direction: "ltr" }}
          size="large"
          autoFocus
          value={displayValue}
          onChange={(value) => {
            const eValue = {
              target: { value },
            } as React.ChangeEvent<HTMLInputElement>;
            handleInputChange(eValue);
          }}
        />
      </Form.Item>
      {errors.userOtp && <ErrorMessage err={`${errors.userOtp.message}`} />}
      <LoginButton btnText="تایید و ادامه" isLoading={isLoading} />
      <Button variant="link" onClick={editPhoneNumber}>
        بازگشت و اصلاح شماره موبایل
      </Button>
      <span>کد فعال سازی را دریافت نکردید؟</span>
      {time === 0 ? (
        <Button
          variant="text"
          onClick={() => {
            setTime(60);
            resendHandler();
          }}
        >
          ارسال مجدد
        </Button>
      ) : (
        formatTime(time)
      )}
    </Card>
  );
};

export default OtpBox;
