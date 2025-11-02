import { Dayjs } from "dayjs";
import { useEffect, useState } from "react";
import { getAgencyBaseType } from "../../agenciesRegister/helper/controller";
import { IOptions } from "@/components/Cities/interface";
import {
  IIndependentReportAgent,
  IIndependentReportAgentFillters,
  IIndependentReportAgentFormData,
  IIndependentReportAgentItem,
} from "../interface";
import {
  gregorianDateFormatter,
  jalaliDayJsConverter,
} from "@/utils/dateConverter";
import { getIndependentReportAgent } from "../helper/controller";
import { TableProps } from "antd";

export const useIndependentReportAgent = () => {
  const columns: TableProps<IIndependentReportAgentItem>["columns"] = [
    {
      key: "userFulName",
      title: "نام کاربر",
      dataIndex: "userFulName",
    },
    {
      key: "deppsitCode",
      title: "کد ملک",
      dataIndex: "deppsitCode",
    },
    {
      key: "status",
      title: "وضعیت ملک",
      dataIndex: "status",
    },
    {
      key: "imagesCount",
      title: "تعداد عکس",
      dataIndex: "imagesCount",
    },
    {
      key: "location",
      title: "مکان",
      dataIndex: "location",
    },
    {
      key: "depositCreateTime",
      title: "تاریخ ثبت",
      dataIndex: "depositCreateTime",
      render: (text) => jalaliDayJsConverter(text),
    },
  ];

  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);
  const [statusLoading, setStatusLoading] = useState(false);
  const [status, setStatus] = useState<IOptions[]>([]);
  const [independentReportAgent, setIndependentReportAgent] =
    useState<IIndependentReportAgent>();
  const [independentReportAgentLoading, setIndependentReportAgentLoading] =
    useState(false);
  const [pageSize, setPageSize] = useState(10);
  const [pageIndex, setPageIndex] = useState(1);
  const [formData, setFormData] = useState<IIndependentReportAgentFormData>();

  useEffect(() => {
    getAgencyBaseType("DepositStatus", setStatusLoading, setStatus as any);
  }, []);

  useEffect(() => {
    getIndependentReportAgent({
      setData: setIndependentReportAgent,
      setLoading: setIndependentReportAgentLoading,
      consultantName: formData?.consultantName,
      createdTimeFrom: formData?.createdTimeFrom,
      createdTimeTo: formData?.createdTimeTo,
      depositCode: formData?.depositCode,
      statusId: formData?.statusId,
      pageIndex: pageIndex,
      pageSize: pageSize,
    });
  }, [pageSize, pageIndex, formData]);

  const submitHandler = (values: IIndependentReportAgentFillters) => {
    setPageIndex(1);
    setFormData({
      consultantName: values?.userName,
      createdTimeFrom: gregorianDateFormatter(
        values?.fromDate?.$D,
        values?.fromDate?.$M,
        values?.fromDate?.$y
      ),
      createdTimeTo: gregorianDateFormatter(
        values?.toDate?.$D,
        values?.toDate?.$M,
        values?.toDate?.$y
      ),
      depositCode: values?.propertyCode,
      statusId: String(values?.status),
    });
  };

  return {
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    statusLoading,
    status,
    submitHandler,
    independentReportAgent,
    independentReportAgentLoading,
    pageSize,
    setPageSize,
    pageIndex,
    setPageIndex,
    columns,
  };
};
