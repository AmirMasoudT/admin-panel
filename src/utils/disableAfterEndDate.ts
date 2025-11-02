import { Dayjs } from "dayjs";

interface Props {
  currentDate: Dayjs;
  toDate: Dayjs | null;
}

const disableAfterEndDate = ({ currentDate, toDate }: Props) => {
  if (!toDate) return false;
  return currentDate.isAfter(toDate, "day");
};

export default disableAfterEndDate;
