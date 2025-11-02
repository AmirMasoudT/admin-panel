import { Dayjs } from "dayjs";

interface Props {
  currentDate: Dayjs;
  fromDate: Dayjs | null;
}

const disableBeforeStartDate = ({ currentDate, fromDate }: Props) => {
  if (!fromDate) return false;
  return currentDate.isBefore(fromDate, "day");
};

export default disableBeforeStartDate;
