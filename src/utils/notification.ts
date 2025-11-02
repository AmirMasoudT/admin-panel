import { notification } from "antd";

export const notificationHandler = (status: string) => {
  let errorMessage: string = "";
  if (typeof status === "string" && status.startsWith("5")) {
    errorMessage = "خطا در برقراری ارتباط با سرور";
  } else if (typeof status === "string" && status === "404") {
    errorMessage = "منابع درخواستی یافت نشد.";
  } else if (typeof status === "string" && status === "400") {
    errorMessage = "کد ارسالی معتبر نمیباشد.";
  } else if (typeof status === "string" && status === "401") {
    errorMessage = "ابتدا وارد شوید.";
  } else {
    errorMessage = "خطایی نامعلوم رخ داده است.";
  }

  notification.error({
    message: "خطایی رخ داده است !",
    description: errorMessage,
    pauseOnHover: false,
    placement: "topRight",
    className: "font-DanaFanumRegular",
  });
};

export const successNotification = (message: string) => {
  notification.success({
    message: "عملیات با موفقیت انجام شد.",
    description: message,
    className: "font-DanaFanumRegular",
  });
};

export const customSuccessNotification = (message: string) => {
  notification.error({
    message: "خطایی رخ داده است.",
    description: message,
    className: "font-DanaFanumRegular",
  });
};
