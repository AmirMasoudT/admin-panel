"use server";

import { cookies } from "next/headers";

export async function setSession(name: string, value: string) {
  cookies().set({ name: name, value: value, httpOnly: false, path: "/" });
}

export async function getSession(name: string) {
  const session = cookies().get(name)?.value;
  return session || "";
}
