import {
  gregorianDateFormatter,
  jalaliDayJsConverter,
} from "@/utils/dateConverter";
import { Button, Form, Tooltip } from "antd";
import { EditOutlined, HistoryOutlined } from "@ant-design/icons";
import { Dayjs } from "dayjs";
import { useEffect, useState } from "react";
import { getDepositList } from "../helper/controller";
import {
  IDepositListFormValues,
  IDepositListItem,
  IDepositListParams,
  IResponse,
  IResponseData,
} from "../interface";
import Link from "next/link";

export const useDepositList = () => {
  const [depositListForm] = Form.useForm();
  const [depositListResponse, setDepositListResponse] =
    useState<IResponse<IResponseData<IDepositListItem>>>();
  const [depositList, setDepositList] = useState<IDepositListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);
  const [formData, setFormData] = useState<IDepositListParams>();
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const stateId = Form.useWatch("provinceSetting", depositListForm)?.value;
  const cityId = Form.useWatch("citySetting", depositListForm)?.value;

  useEffect(() => {
    if (!formData) {
      setFormData({
        propertyTypeId: depositListForm.getFieldValue("propertyType"),
        categoryTypeId: depositListForm.getFieldValue("depositCategory"),
        status: depositListForm.getFieldValue("status"),
        renew:
          depositListForm.getFieldsValue().checkBoxes?.extendedDeposits ??
          false,
        iswaited:
          depositListForm.getFieldsValue().checkBoxes?.uncheckedDeposits ??
          false,
        role: depositListForm.getFieldValue("userType"),
      });
    }
  }, []);

  useEffect(() => {
    if (!formData) return;
    getDepositList({
      setData: setDepositList,
      setDepositListResponse: setDepositListResponse,
      setLoading: setLoading,
      PageIndex: pageIndex,
      PageSize: pageSize,
      ...formData,
    });
  }, [formData, pageIndex, pageSize]);

  const tableColumns = [
    { title: "کد ملک", dataIndex: "code", key: "code" },
    {
      title: "نام و نام خانوادگی مالک/مشاور",
      dataIndex: "fullName",
      key: "fullName",
    },
    { title: "تلفن همراه", dataIndex: "phonenumber", key: "phonenumber" },
    {
      title: "تاریخ",
      dataIndex: "createdDate",
      key: "createdDate",
      render: (createdDate: string) => jalaliDayJsConverter(createdDate),
    },
    { title: "نوع معامله", dataIndex: "category", key: "category" },
    { title: "نوع ملک", dataIndex: "property", key: "property" },
    { title: "موقعیت", dataIndex: "location", key: "location" },
    { title: "تصاویر", dataIndex: "imageCount", key: "imageCount" },
    { title: "وضعیت", dataIndex: "status", key: "status" },
    {
      title: "تمدید ملک",
      dataIndex: "renewed",
      key: "renewed",
      render: (state: boolean) => (
        <HistoryOutlined
          className={`flex !w-full justify-center text-[20px] ${
            state ? "text-primary" : "text-gray-600"
          }`}
        />
      ),
    },
    {
      title: "سایر موارد",
      dataIndex: "id",
      key: "id",
      render: (id: number) => (
        <Tooltip title={`ویرایش ملک ${id}`} placement="bottom">
          <Link href={`/adminDeposit/depositList/${id}`}>
            <Button
              className="flex !w-full justify-center"
              size="small"
              color="default"
              variant="link"
              icon={<EditOutlined style={{ fontSize: "20px" }} />}
            />
          </Link>
        </Tooltip>
      ),
    },
  ];

  const onDepositListFormSubmit = (value: IDepositListFormValues) => {
    setPageIndex(1);
    setFormData({
      name: value.agentName,
      family: value.agentFamily,
      propertyTypeId: value.propertyType,
      categoryTypeId: value.depositCategory,
      status: value.status,
      phonenumber: value.agentPhone,
      fromDate: gregorianDateFormatter(
        value.fromDate?.$D,
        value.fromDate?.$M,
        value.fromDate?.$y
      ),
      toDate: gregorianDateFormatter(
        value.toDate?.$D,
        value.toDate?.$M,
        value.toDate?.$y
      ),
      stateId: value.provinceSetting?.value,
      cityId: value.citySetting?.value,
      regionId: value.regionSetting?.value,
      renew: value.checkBoxes.extendedDeposits,
      iswaited: value.checkBoxes.uncheckedDeposits,
      role: value.userType,
    });
  };

  return {
    onDepositListFormSubmit,
    depositListForm,
    depositList,
    stateId,
    cityId,
    loading,
    fromDate,
    toDate,
    setFromDate,
    setToDate,
    tableColumns,
    depositListResponse,
    pageIndex,
    setPageIndex,
    pageSize,
    setPageSize,
  };
};
