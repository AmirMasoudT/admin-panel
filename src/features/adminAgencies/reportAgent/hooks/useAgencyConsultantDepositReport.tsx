import {
  gregorianDateFormatter,
  jalaliDayJsConverter,
} from "@/utils/dateConverter";
import { TableProps } from "antd";
import { Dayjs } from "dayjs";
import { useEffect, useState } from "react";
import { Response } from "redaxios";
import { IResponse } from "../../../adminDeposit/depositReportList/interface/index";
import { IAgenciesListItem, IResponseData } from "../../agenciesList/interface";
import { getAgencyConsultantDepositReport } from "../helper/controller";
import {
  IAgenciesConsultantDepositReport,
  IAgencyConsultantDepositReportDataType,
  IAgencyConsultantDepositReportFilters,
  IAgencyConsultantDepositReportFormData,
} from "../interface";

export const useAgencyConsultantDepositReport = () => {
  const columns: TableProps<IAgencyConsultantDepositReportDataType>["columns"] =
    [
      {
        title: "ردیف",
        dataIndex: "index",
        key: "index",
        render: (_, __, index) => index + 1,
      },
      {
        title: "نام کاربری",
        dataIndex: "userFulName",
        key: "userFulName",
      },
      {
        title: "نام آژانس",
        dataIndex: "agencyName",
        key: "agencyName",
      },
      {
        title: "کد ملک",
        dataIndex: "deppsitCode",
        key: "deppsitCode",
      },
      {
        title: "وضعیت ملک",
        dataIndex: "status",
        key: "status",
      },
      {
        title: "تعداد عکس",
        dataIndex: "imagesCount",
        key: "imagesCount",
      },
      {
        title: "تاریخ ثبت",
        dataIndex: "depositCreateTime",
        key: "depositCreateTime",
        render: (text) => jalaliDayJsConverter(text),
      },
    ];

  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);
  useState<IResponse<IResponseData<IAgenciesListItem>>>();
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [agencyConsultantDepositReport, setAgencyConsultantDepositReport] =
    useState<Response<IAgenciesConsultantDepositReport>>();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] =
    useState<IAgencyConsultantDepositReportFormData>();
  useEffect(() => {
    getAgencyConsultantDepositReport({
      setData: setAgencyConsultantDepositReport,
      setLoading,
      pageIndex: pageIndex,
      pageSize: pageSize,
      ...formData,
    });
  }, [pageIndex, pageSize, formData]);

  const submitHandler = (values: IAgencyConsultantDepositReportFilters) => {
    setPageIndex(1);
    setFormData({
      agencyId: values?.agencyName,
      agencyTypeId: values?.agencyType,
      adminId: values?.adminName,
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
      statusId: values?.status,
      depositCode: values?.propertyCode,
    });
  };

  return {
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    submitHandler,
    columns,
    agencyConsultantDepositReport,
    loading,
    pageIndex,
    setPageIndex,
    pageSize,
    setPageSize,
  };
};
