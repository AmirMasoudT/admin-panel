import { useForm } from "antd/lib/form/Form";
import { Dayjs } from "dayjs";
import { useEffect, useState } from "react";
import { getAgenciesList } from "../helper/controller";
import {
  EditOutlined,
  StarFilled,
  CheckCircleFilled,
  CloseCircleFilled,
} from "@ant-design/icons";

import {
  IAgenciesListItem,
  IAgenciesListParams,
  IAgencyItemStatus,
  IAgencyListTableData,
  IAgenicesListFormValues,
  IPlacesData,
  IResponse,
  IResponseData,
} from "../interface";
import { Button, Form, TableProps, Tooltip } from "antd";
import {
  gregorianDateFormatter,
  jalaliDayJsConverter,
} from "@/utils/dateConverter";
import Link from "next/link";

export const useAgenciesList = () => {
  type OptionType = { value: string; label: string };

  const agencyStatusOptions: OptionType[] = [
    { value: "1", label: "فعال" },
    { value: "0", label: "غیرفعال" },
  ];

  const adminNameOptions: OptionType[] = [
    { value: "-1", label: "همه موارد" },
    { value: "358079", label: "شبنم ریخته گر" },
    { value: "344980", label: "اردلان قاسمی" },
    { value: "443389", label: "ارغوان قارون پور" },
    { value: "364043", label: "آرمان خسروی" },
    { value: "209739", label: "آزاده صالح" },
    { value: "151867", label: "آزاده نوری ربیعی" },
    { value: "388902", label: "اشکان نادری" },
    { value: "391897", label: "اعظم ملازاده" },
    { value: "245284", label: "افشاری پور فروشگاه کامپیوتر دانش" },
    { value: "243822", label: "آقای هدایت نمایندگی بانک املاک اصفهان" },
  ];

  const columns: TableProps<IAgencyListTableData>["columns"] = [
    {
      title: "شماره پروانه آژانس",
      dataIndex: "licenseNumber",
      key: "licenseNumber",
    },
    {
      title: "نام آژانس",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "نام مدیر آژانس",
      dataIndex: "managerName",
      key: "managerName",
    },
    {
      title: "تلفن ثابت اصلی",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "تلفن همراه مدیر",
      dataIndex: "managerPhoneNumber",
      key: "managerPhoneNumber",
    },
    {
      title: "شهر محل فعالیت",
      dataIndex: "city",
      key: "city",
    },
    {
      title: "تاریخ عضویت",
      dataIndex: "createdTime",
      key: "createdTime",
      render: (createdTime) => jalaliDayJsConverter(createdTime),
    },
    {
      title: "تاریخ پایان فعال سازی",
      dataIndex: "expirationTime",
      key: "expirationTime",
      render: (expirationTime) =>
        expirationTime && jalaliDayJsConverter(expirationTime),
    },
    {
      title: "نام ادمین",
      dataIndex: "adminName",
      key: "adminName",
    },
    {
      title: "وضعیت",
      dataIndex: "status",
      key: "status",
      render: (status: IAgencyItemStatus) => {
        return (
          <div className="w-full flex items-center justify-center gap-1">
            <Tooltip title={"املاک برگزیده"}>
              <StarFilled
                className={`text-[20px] 
                  ${status.isFavorite ? "text-yellow-400" : "text-gray-400"}`}
              />
            </Tooltip>
            <Tooltip title={!status.disabled ? "آژانس فعال" : "آژانس غیرفعال"}>
              {!status.disabled ? (
                <CheckCircleFilled className="text-[20px] text-green-500" />
              ) : (
                <CloseCircleFilled className="text-[20px] text-red-500" />
              )}
            </Tooltip>
          </div>
        );
      },
    },
    {
      title: "سایر موارد",
      dataIndex: "id",
      key: "id",
      render: (_, record) => {
        return (
          <Tooltip title={"ویرایش آژانس"} placement="bottom">
            <Link
              className="flex !w-full justify-center"
              href={`/adminAgencies/register/${record.id}`}
            >
              <EditOutlined style={{ fontSize: "20px" }} />
            </Link>
          </Tooltip>
        );
      },
    },
  ];

  const [agenciesListForm] = Form.useForm();
  const [agenciesListResponse, setAgenciesListResponse] =
    useState<IResponse<IResponseData<IAgenciesListItem>>>();
  const [membershipFromDate, setMembershipFromDate] = useState<Dayjs | null>(
    null
  );
  const [membershipToDate, setMembershipToDate] = useState<Dayjs | null>(null);
  const [deactivityFromDate, setDeactivityFromDate] = useState<Dayjs | null>(
    null
  );
  const [deactivityToDate, setDeactivityToDate] = useState<Dayjs | null>(null);
  const [agenciesList, setAgenciesList] = useState<IAgenciesListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<IAgenciesListParams>();
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const stateId = Form.useWatch("provinceSetting", agenciesListForm)?.value;
  const cityId = Form.useWatch("citySetting", agenciesListForm)?.value;

  useEffect(() => {
    if (!formData) {
      setFormData({
        disabled:
          agenciesListForm.getFieldValue("agencyStatus") === "1" ? false : true,
      });
    }
  }, []);

  useEffect(() => {
    if (!formData) return;
    getAgenciesList({
      setData: setAgenciesList,
      setAgenciesListResponse: setAgenciesListResponse,
      setLoading: setLoading,
      PageIndex: pageIndex,
      PageSize: pageSize,
      ...formData,
    });
  }, [formData, pageIndex, pageSize]);

  const submitHandler = (value: IAgenicesListFormValues) => {
    setPageIndex(1);
    setFormData({
      cityId: value.citySetting?.value,
      createdTimeFrom: gregorianDateFormatter(
        value.membershipFromDate?.$D,
        value.membershipFromDate?.$M,
        value.membershipFromDate?.$y
      ),
      createdTimeTo: gregorianDateFormatter(
        value.membershipToDate?.$D,
        value.membershipToDate?.$M,
        value.membershipToDate?.$y
      ),
      disabled: value.agencyStatus === "1" ? false : true,
      expirationTimeTo: gregorianDateFormatter(
        value.deactivityToDate?.$D,
        value.deactivityToDate?.$M,
        value.deactivityToDate?.$y
      ),
      expirationTimeFrom: gregorianDateFormatter(
        value.deactivityFromDate?.$D,
        value.deactivityFromDate?.$M,
        value.deactivityFromDate?.$y
      ),
      licenseNumber: value.agencyLicenseNumber,
      managerPhoneNumber: value.managerPhone,
      name: value.agencyName,
      phone: value.agencyPhone,
      regionId: value.regionSetting?.value,
      stateId: value?.provinceSetting?.value,
      isFaviourit: value.selectedDeposits,
    });
  };

  return {
    membershipFromDate,
    setMembershipFromDate,
    membershipToDate,
    setMembershipToDate,
    deactivityFromDate,
    setDeactivityFromDate,
    deactivityToDate,
    setDeactivityToDate,
    agenciesListForm,
    stateId,
    agencyStatusOptions,
    adminNameOptions,
    cityId,
    columns,
    agenciesList,
    loading,
    pageIndex,
    setPageIndex,
    agenciesListResponse,
    submitHandler,
    pageSize,
    setPageSize,
  };
};
