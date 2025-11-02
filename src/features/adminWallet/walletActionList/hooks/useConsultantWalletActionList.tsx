import { Dayjs } from "dayjs";
import { useEffect, useState } from "react";
import { getConsultantWalletActions } from "../helper/controller";
import {
  IConsultantWalletAction,
  IConsultantWalletActionFormData,
  IConsultantWalletActionsFillter,
  IConsultantWalletActionTableDataType,
} from "../interface";
import { IResponseData } from "@/features/adminAgencies/agenciesList/interface";
import { TableProps } from "antd";
import {
  gregorianDateFormatter,
  jalaliDayJsConverter,
} from "@/utils/dateConverter";

export const useConsultantWalletActionList = () => {
  type OptionType = { value: string; label: string };
  const userTypeOptions: OptionType[] = [
    { value: "0", label: "همه موارد" },
    { value: "1", label: "کاربر" },
    { value: "2", label: "مستقل" },
    { value: "3", label: "درون سازمانی" },
    { value: "4", label: "برون سازمانی" },
  ];

  const columns: TableProps<IConsultantWalletActionTableDataType>["columns"] = [
    {
      title: "نام مشاور",
      align: "center",
      dataIndex: "fullName",
      key: "fullName",
    },
    {
      title: "موبایل",
      align: "center",
      dataIndex: "phonenumber",
      key: "phonenumber",
    },
    {
      title: "عنوان",
      align: "center",
      dataIndex: "transactionType",
      key: "transactionType",
    },
    {
      title: "مبلغ (تومان)",
      align: "center",
      dataIndex: "amount",
      key: "amount",
    },
    {
      title: "نوع عملیات",
      align: "center",
      dataIndex: "changeStatuse",
      key: "changeStatuse",
    },
    {
      title: "تاریخ",
      align: "center",
      dataIndex: "createdDate",
      key: "createdDate",
      render: (text) => jalaliDayJsConverter(text),
    },
    {
      title: "ساعت",
      align: "center",
      dataIndex: "hour",
      key: "hour",
    },
  ];

  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);
  const [consultantWalletActions, setConsultantWalletActions] =
    useState<IResponseData<IConsultantWalletAction>>();
  const [consultantWalletActionsLoading, setConsultantWalletActionsLoading] =
    useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [formData, setFormData] = useState<IConsultantWalletActionFormData>();

  useEffect(() => {
    getConsultantWalletActions({
      setData: setConsultantWalletActions,
      setLoading: setConsultantWalletActionsLoading,
      changeStatuseType: formData?.changeStatuseType,
      family: formData?.family,
      fromDate: formData?.fromDate,
      phonenumber: formData?.phonenumber,
      role: formData?.role,
      toDate: formData?.toDate,
      transactionType: formData?.transactionType,
      PageSize: pageSize,
      PageIndex: pageIndex,
    });
  }, [pageIndex, pageSize, formData]);

  const submitHandler = (values: IConsultantWalletActionsFillter) => {
    setFormData({
      changeStatuseType: values?.status as number,
      family: values?.family,
      fromDate: gregorianDateFormatter(
        values.fromDate?.$D,
        values.fromDate?.$M,
        values.fromDate?.$y
      ),
      phonenumber: values?.phoneNumber,
      role: values?.userType as number,
      toDate: gregorianDateFormatter(
        values.toDate?.$D,
        values.toDate?.$M,
        values.toDate?.$y
      ),
      transactionType: String(values?.transactionType) as string,
    });
    setPageIndex(1);
  };

  return {
    userTypeOptions,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    consultantWalletActions,
    consultantWalletActionsLoading,
    setPageIndex,
    pageIndex,
    columns,
    pageSize,
    setPageSize,
    submitHandler,
  };
};
