import { IResponseData } from "@/features/adminAgencies/agenciesList/interface";
import { Dayjs } from "dayjs";
import { useEffect, useState } from "react";
import {
  IOfficeWalletActionDataType,
  IOfficeWalletActionList,
  IOfficeWalletActionListFillters,
  IOfficeWalletActionListFormData,
} from "../interface";
import { getOfficeWalletActionList } from "../helper/controller";
import { TableProps } from "antd";
import {
  gregorianDateFormatter,
  jalaliDayJsConverter,
} from "@/utils/dateConverter";

export const useOfficeWalletActionList = () => {
  type OptionType = { value: string; label: string };

  const agencyTypeOptions: OptionType[] = [
    { value: "0", label: "همه موارد" },
    { value: "1", label: "کاربر" },
    { value: "2", label: "مستقل" },
    { value: "3", label: "درون سازمانی" },
    { value: "4", label: "برون سازمانی" },
  ];

  const columns: TableProps<IOfficeWalletActionDataType>["columns"] = [
    {
      title: "نام آژانس",
      align: "center",
      dataIndex: "agencyName",
      key: "agencyName",
    },
    {
      title: "تلفن",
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
  const [officeWalletActionList, setOfficeWalletActionList] =
    useState<IResponseData<IOfficeWalletActionList>>();
  const [officeWalletActionListLoading, setOfficeWalletActionListLoading] =
    useState(false);
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [formData, setFormData] = useState<IOfficeWalletActionListFormData>();

  useEffect(() => {
    getOfficeWalletActionList({
      setData: setOfficeWalletActionList,
      setLoading: setOfficeWalletActionListLoading,
      changeStatuseType: formData?.changeStatuseType,
      family: formData?.family,
      fromDate: formData?.fromDate,
      phonenumber: formData?.phonenumber,
      toDate: formData?.toDate,
      transactionType: formData?.transactionType,
      PageIndex: pageIndex,
      PageSize: pageSize,
    });
  }, [pageIndex, pageSize, formData]);

  const submitHandler = (values: IOfficeWalletActionListFillters) => {
    setPageIndex(1);
    setFormData({
      changeStatuseType: values?.status as number,
      family: values?.family,
      fromDate: gregorianDateFormatter(
        values.fromDate?.$D,
        values.fromDate?.$M,
        values.fromDate?.$y
      ),
      toDate: gregorianDateFormatter(
        values.toDate?.$D,
        values.toDate?.$M,
        values.toDate?.$y
      ),
      phonenumber: values?.phoneNumber,
      transactionType: values?.transactionType as number,
    });
  };

  return {
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    setPageIndex,
    setPageSize,
    officeWalletActionList,
    officeWalletActionListLoading,
    columns,
    pageIndex,
    pageSize,
    submitHandler,
  };
};
