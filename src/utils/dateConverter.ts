import dayjs from "dayjs";
import "dayjs/locale/fa";
import jalaliday from "jalaliday";

dayjs.extend(jalaliday);

export const gregorianDateFormatter = (
  day?: number,
  month?: number,
  year?: number
) => {
  if (day === undefined || month === undefined || year === undefined) {
    return undefined;
  }
  const formattedMonth = String(month + 1).padStart(2, "0");
  const formattedDay = String(day).padStart(2, "0");
  return `${year}-${formattedMonth}-${formattedDay}`;
};

export const jalaliDayJsConverter = (date: string) => {
  const dayJsDate = dayjs(date).calendar("jalali").toString().split("/");
  return [dayJsDate[2], dayJsDate[0], dayJsDate[1]].join("/");
};
