import {
  gregorianDateFormatter,
  jalaliDayJsConverter,
} from "@/utils/dateConverter";
import { Form, TableProps } from "antd";
import { Dayjs } from "dayjs";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getAgenciesReport } from "../helper/controller";
import {
  IAgenciesReportData,
  IAgenciesReportDataType,
  IAgenciesReportFormData,
  IAgenciesReportFormValues,
  IAgenciesReportResponse,
} from "../interface";

export const useReportAgencies = () => {
  const columns: TableProps<IAgenciesReportDataType>["columns"] = [
    {
      title: "ردیف",
      dataIndex: "rowIndex",
      key: "rowIndex",
      render: (_, __, index: number) => index + 1,
    },
    {
      title: "نام آژانس",
      dataIndex: "name",
      key: "name",
      render: (text, record) => (
        <Link href={`/adminAgencies/register/${record.id}`}>{text}</Link>
      ),
    },
    {
      title: "تاریخ عضویت",
      dataIndex: "createdTime",
      key: "createdTime",
      render: (text) => jalaliDayJsConverter(text),
    },
    {
      title: "مدیر آژانس",
      dataIndex: "managerName",
      key: "managerName",
    },
    {
      title: "تعداد کاربران آژانس",
      dataIndex: "usersCount",
      key: "usersCount",
    },
    {
      title: "املاک در حال نمایش",
      dataIndex: "approvedDepositsCount",
      key: "approvedDepositsCount",
    },
    {
      title: "املاک آرشیو شده",
      dataIndex: "archivedDepositsCount",
      key: "archivedDepositsCount",
    },
    {
      title: "املاک منتطر تایید",
      dataIndex: "awaitingAcceptDepositsCount",
      key: "awaitingAcceptDepositsCount",
    },
    {
      title: "املاک تمدید شده",
      dataIndex: "extendedDepositsCount",
      key: "extendedDepositsCount",
    },
    {
      title: "املاک حذف شده",
      dataIndex: "deletedDepositsCount",
      key: "deletedDepositsCount",
    },
    {
      title: "موجودی کیف پول",
      dataIndex: "wallet",
      key: "wallet",
    },
  ];

  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);
  const [agenciesReport, setAgenciesReport] =
    useState<IAgenciesReportResponse>();
  const [agenciesReportDetails, setAgenciesReportDetails] =
    useState<IAgenciesReportData>();
  const [agenciesReportLoading, setAgenciesReportLoading] = useState(false);
  const [formData, setFormData] = useState<IAgenciesReportFormData>();
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [form] = Form.useForm();

  const stateId = Form.useWatch("province", form)?.value;
  const cityId = Form.useWatch("city", form)?.value;

  useEffect(() => {
    getAgenciesReport({
      setData: setAgenciesReport,
      setReport: setAgenciesReportDetails,
      setLoding: setAgenciesReportLoading,
      pageIndex: pageIndex,
      pageSize: pageSize,
      ...formData,
    });
  }, [pageIndex, formData, pageSize]);

  const submitHandler = (fields: IAgenciesReportFormValues) => {
    setPageIndex(1);
    setFormData({
      stateId: fields?.province?.value,
      cityId: fields?.city?.value,
      regionId: fields?.region?.value,
      adminId: fields?.adminName,
      createdTimeFrom: gregorianDateFormatter(
        fields?.fromDate?.$D,
        fields?.fromDate?.$M,
        fields?.fromDate?.$y
      ),
      createdTimeTo: gregorianDateFormatter(
        fields?.toDate?.$D,
        fields?.toDate?.$M,
        fields?.toDate?.$y
      ),
    });
  };

  return {
    fromDate,
    cityId,
    stateId,
    setFromDate,
    toDate,
    setToDate,
    form,
    submitHandler,
    pageIndex,
    setPageIndex,
    pageSize,
    setPageSize,
    agenciesReport,
    agenciesReportLoading,
    agenciesReportDetails,
    columns,
  };
};
