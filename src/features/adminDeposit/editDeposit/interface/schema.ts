import { z } from "zod";

export const requestCategorySchema = z.discriminatedUnion("depositCategoryId", [
  z.object({
    depositCategoryId: z.literal("0"),
  }),
  z.object({
    depositCategoryId: z.literal("1"),
    price: z
      .string({
        required_error: "حدود قیمت را وارد کنید",
        invalid_type_error: "حدود قیمت را وارد کنید",
      })
      .min(1, { message: "حدود قیمت را وارد کنید" })
      .regex(/^[0-9\u06F0-\u06F9]+$/, {
        message: "قیمت وارد شده معتبر نمیباشد",
      }),
  }),
  z.object({
    depositCategoryId: z.literal("2"),
    rentPrice: z
      .string({
        required_error: "حدود ودیعه را وارد کنید",
        invalid_type_error: "حدود ودیعه را وارد کنید",
      })
      .min(1, { message: "حدود ودیعه را وارد کنید" })
      .regex(/^[0-9\u06F0-\u06F9]+$/, {
        message: "ودیعه وارد شده معتبر نمیباشد",
      }),
    rentalPrice: z
      .string({
        required_error: "حدود اجاره را وارد کنید",
        invalid_type_error: "حدود اجاره را وارد کنید",
      })
      .min(1, { message: "حدود اجاره را وارد کنید" })
      .regex(/^[0-9\u06F0-\u06F9]+$/, {
        message: "اجاره وارد شده معتبر نمیباشد",
      }),
  }),
]);

export const registerDepositSchema = z
  .object({
    depositCategoryId: z.string().refine((value) => value !== "0", {
      message: "نوع تقاضا را انتخاب",
    }),
    propertyTypeId: z.string().refine((value) => value !== "0", {
      message: "نوع ملک را انتخاب",
    }),
    title: z
      .string()
      .min(1, { message: "عنوان آگهی را وارد کنید" })
      .regex(/^[^a-zA-Z]+$/, "عنوان آگهی نامعتبر است"),

    provinceId: z
      .object({
        value: z.string(),
        key: z.string(),
        lable: z.string(),
        lat: z.string(),
        long: z.string(),
      })
      .optional(),
    cityId: z
      .object({
        value: z.string(),
        key: z.string(),
        lable: z.string(),
        lat: z.string(),
        long: z.string(),
      })
      .optional(),
    regionId: z
      .object({
        value: z.string(),
        key: z.string(),
        lable: z.string(),
        lat: z.string(),
        long: z.string(),
      })
      .optional(),
    userName: z
      .string()
      .optional()
      .refine((val) => !val || /^[\u0600-\u06FF\s]+$/.test(val), {
        message: "نام وارد شده معتبر نمیباشد",
      }),
    nationalCode: z
      .string()
      // .regex(/^(?:[0-9\u06F0-\u06F9]){10}$/, {
      //   message: "کد ملی معتبر نمیباشد",
      // })
      .optional(),
    mainStreet: z
      .string()
      .min(1, { message: "خیابان  اصلی را وارد کنید" })
      .regex(/^[^a-zA-Z]+$/, "خیابان اصلی نامعتبر است"),
    description: z.string().optional(),
    fieldValues: z.array(
      z.object({
        id: z.number().optional(),
        value: z.any().optional(),
        optionId: z.number().optional(),
      })
    ),
  })
  .and(requestCategorySchema);

export type PropertyRegisterSchema = z.infer<typeof registerDepositSchema>;

export const depositRegisterFormDefaultValues: PropertyRegisterSchema = {
  mainStreet: "",
  depositCategoryId: "0",
  propertyTypeId: "0",
  title: "",
  description: "",
  fieldValues: [],
  userName: "",
  // nationalCode: "",
};
