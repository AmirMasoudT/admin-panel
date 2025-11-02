import DeltaTextBox from "@/components/DeltaTextBox";
import { Card, Divider } from "antd";
import { IAgencyropertyReportSummaryProps } from "../interface";

export default function AgencyPropertyReportSummary({
  summary,
  count,
}: IAgencyropertyReportSummaryProps) {
  return (
    <Card className="mt-5">
      <div className="w-full flex flex-col  items-center">
        <Divider>خلاصه گزارش آژانس های فعال</Divider>
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <DeltaTextBox
            isFullWidth
            alignCenter
            text={String(count)}
            title="تعداد مشاوران ثبت شده"
          />
          <DeltaTextBox
            isFullWidth
            alignCenter
            text={summary?.approvedDepositsCount}
            title="کل املاک تایید شده"
          />
          <DeltaTextBox
            isFullWidth
            alignCenter
            text={summary?.awaitingAcceptDepositsCount}
            title="املاک منتظر تایید"
          />
          <DeltaTextBox
            isFullWidth
            alignCenter
            text={summary?.archivedDepositsCount}
            title="املاک آرشیو شده"
          />
          <DeltaTextBox
            isFullWidth
            alignCenter
            text={summary?.extendedDepositsCount}
            title="املاک تمدید شده"
          />
          <DeltaTextBox
            isFullWidth
            alignCenter
            text={summary?.deletedDepositsCount}
            title="املاک حذف شده"
          />
        </div>
      </div>
    </Card>
  );
}
