import { Form, TableProps } from "antd";
import { Dayjs } from "dayjs";
import { useEffect, useState } from "react";
import {
  IAgencyPropertyReportFormData,
  IAgencyPropertyReportFormValues,
  IAgencyPropertyReportItems,
  IAgencyPropertyReportResponse,
} from "../interface";
import { getAgenciesReport } from "../helper/controller";
import { gregorianDateFormatter } from "@/utils/dateConverter";

export const useReportProperty = () => {
  const tableColumns: TableProps<IAgencyPropertyReportItems>["columns"] = [
    {
      title: "ردیف",
      dataIndex: "rowIndex",
      key: "rowIndex",
      render: (_, __, index: number) => index + 1,
    },
    {
      title: "نام کاربر",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "سمت",
      dataIndex: "roleName",
      key: "roleName",
    },
    {
      title: "نام مستعار",
      dataIndex: "nickName",
      key: "nickName",
    },
    {
      title: "نام آژانس",
      dataIndex: "agencyName",
      key: "agencyName",
    },
    {
      title: "تلفن همراه",
      dataIndex: "phoneNumber",
      key: "phoneNumber",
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
      title: "کل املاک تایید شده(نمایش + آرشیو)",
      dataIndex: "approved&archivedDepositsCount",
      key: "approved&archivedDepositsCount",
      render: (_, record) =>
        record?.approvedDepositsCount + record?.archivedDepositsCount,
    },
    {
      title: "املاک منتظر تایید",
      dataIndex: "awaitingAcceptDepositsCount",
      key: "awaitingAcceptDepositsCount",
    },
    {
      title: "املاک تمدید شده",
      dataIndex: "extendedDepositsCount",
      key: "extendedDepositsCount",
    },
  ];

  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);
  const [loading, setLoading] = useState(false);
  const [agencyPropertyReport, setAgencyPropertyReport] =
    useState<IAgencyPropertyReportResponse>();
  const [formData, setFormData] = useState<IAgencyPropertyReportFormData>();
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [form] = Form.useForm();
  const agencyType = Form.useWatch("agencyType", form);

  useEffect(() => {
    getAgenciesReport({
      setData: setAgencyPropertyReport,
      setLoding: setLoading,
      pageIndex: pageIndex,
      pageSize: pageSize,
      ...formData,
    });
  }, [formData, pageIndex, pageSize]);

  const onAgencyPropertyReportSubmit = (
    value: IAgencyPropertyReportFormValues
  ) => {
    setPageIndex(1);

    setFormData({
      agencyId: value?.agencyName,
      consultantName: value.consultantName,
      consultantNickName: value.nickname,
      agencyTypeId: value.agencyType,
      adminId: value.adminName,
      createdTimeFrom: gregorianDateFormatter(
        value.fromDate?.$D,
        value.fromDate?.$M,
        value.fromDate?.$y
      ),
      createdTimeTo: gregorianDateFormatter(
        value.toDate?.$D,
        value.toDate?.$M,
        value.toDate?.$y
      ),
    });
  };

  return {
    onAgencyPropertyReportSubmit,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    loading,
    tableColumns,
    agencyPropertyReport,
    pageIndex,
    setPageIndex,
    pageSize,
    setPageSize,
    form,
    agencyType,
  };
};
