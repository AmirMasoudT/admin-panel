import { z } from "zod";

export const loginFormSchema = z.object({
  userPhoneNumber: z
    .string()
    .min(1, { message: "شماره تلفن همراه را وارد کنید" })
    .regex(/^[0-9\u06F0-\u06F9]+$/, {
      message: "شماره تلفن همراه معتبر نمیباشد",
    }),
  userOtp: z.string().optional(),
});

export type SLoginForm = z.infer<typeof loginFormSchema>;
