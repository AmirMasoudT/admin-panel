"use server";

import { cookies } from "next/headers";
import { CITY_SESSION } from "./sessions";

export async function setCity(cityName: string) {
  cookies().set(CITY_SESSION, cityName);
}
export async function getCity() {
  const city = cookies().get(CITY_SESSION)?.value;
  return city || "";
}

export async function removeCity() {
  cookies().delete(CITY_SESSION);
}
