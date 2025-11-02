import { Dayjs } from "dayjs";
import { Dispatch, useEffect, useState } from "react";
import {
  IIndependentReportProperty,
  IIndependentReportPropertyFillters,
  IIndependentReportPropertyFormData,
  IIndependentReportPropertyItem,
} from "../interface";
import { gregorianDateFormatter } from "@/utils/dateConverter";
import { getIndependentReportProperty } from "../helper/controller";
import { TableProps } from "antd";

export const useIndependentReportProperty = () => {
  const columns: TableProps<IIndependentReportPropertyItem>["columns"] = [
    {
      title: "نام کاربر",
      key: "name",
      dataIndex: "name",
    },
    {
      title: "نام مستعار",
      key: "nickName",
      dataIndex: "nickName",
    },
    {
      title: "تلفن همراه",
      key: "phoneNumber",
      dataIndex: "phoneNumber",
    },
    {
      title: "املاک در حال نمایش",
      key: "approvedDepositsCount",
      dataIndex: "approvedDepositsCount",
    },
    {
      title: "املاک آرشیو شده",
      key: "archivedDepositsCount",
      dataIndex: "archivedDepositsCount",
    },
    {
      title: "املاک منتطر تایید",
      key: "awaitingAcceptDepositsCount",
      dataIndex: "awaitingAcceptDepositsCount",
    },
    {
      title: "املاک تمدید شده",
      key: "extendedDepositsCount",
      dataIndex: "extendedDepositsCount",
    },
    {
      title: "املاک حذف شده",
      key: "deletedDepositsCount",
      dataIndex: "deletedDepositsCount",
    },
  ];

  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);
  const [independentReportProperty, setIndependentReportProperty] =
    useState<IIndependentReportProperty>();
  const [
    independentReportPropertyLoading,
    setIndependentReportPropertyLoading,
  ] = useState(false);
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [formData, setFormData] =
    useState<IIndependentReportPropertyFormData>();

  useEffect(() => {
    getIndependentReportProperty({
      setData: setIndependentReportProperty,
      setLoading: setIndependentReportPropertyLoading,
      consultantName: formData?.consultantName,
      consultantNickName: formData?.consultantNickName,
      createdTimeFrom: formData?.createdTimeFrom,
      createdTimeTo: formData?.createdTimeTo,
      pageIndex: pageIndex,
      pageSize: pageSize,
    });
  }, [pageSize, pageIndex, formData]);

  const submitHandler = (values: IIndependentReportPropertyFillters) => {
    setPageIndex(1);
    setFormData({
      consultantName: values?.name,
      consultantNickName: values?.nickName,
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
    });
  };

  return {
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    submitHandler,
    independentReportProperty,
    independentReportPropertyLoading,
    pageIndex,
    setPageIndex,
    pageSize,
    setPageSize,
    columns,
  };
};
