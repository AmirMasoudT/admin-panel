import DeltaTextBox from "@/components/DeltaTextBox";
import { Card } from "antd";
import { IAgenciesReportSummaryProps } from "../interface";

export default function AgenciesReportSummary({
  summary,
  count,
}: IAgenciesReportSummaryProps) {
  return (
    <Card className="mt-5">
      <div className="w-full flex flex-col gap-8 items-center">
        <div className="text-xl text-gray-600 font-semibold">
          خلاصه گزارش آژانس های فعال
        </div>
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <DeltaTextBox
            isFullWidth
            alignCenter
            text={summary?.usersCount}
            title="تعداد کاربران"
          />
          <DeltaTextBox
            isFullWidth
            alignCenter
            text={String(count)}
            title="تعداد آژانس‌ها"
          />
          <DeltaTextBox
            isFullWidth
            alignCenter
            text={summary?.approvedDepositsCount}
            title="املاک در حال نمایش"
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
