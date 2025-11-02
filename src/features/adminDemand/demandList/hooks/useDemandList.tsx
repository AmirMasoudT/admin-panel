import { EditOutlined } from "@ant-design/icons";
import { Button, Form, Tooltip } from "antd";
import { Dayjs } from "dayjs";
import { useEffect, useState } from "react";
import {
  IDemandListFormValues,
  IDemandListItem,
  IDemandListParams,
  IResponse,
  IResponseData,
} from "../interface";

import {
  gregorianDateFormatter,
  jalaliDayJsConverter,
} from "@/utils/dateConverter";
import { getDemandList } from "../helper/controller";

export const useDemandList = () => {
  const [demandListForm] = Form.useForm();
  const [demandListResponse, setDemandListResponse] =
    useState<IResponse<IResponseData<IDemandListItem>>>();
  const [demandList, setDemandList] = useState<IDemandListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);
  const [formData, setFormData] = useState<IDemandListParams>();
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const stateId = Form.useWatch("provinceSetting", demandListForm)?.value;

  useEffect(() => {
    if (!formData) {
      setFormData({});
    }
  }, []);

  useEffect(() => {
    if (!formData) return;
    getDemandList({
      setData: setDemandList,
      setDemandListResponse: setDemandListResponse,
      setLoading: setLoading,
      PageIndex: pageIndex,
      PageSize: pageSize,
      ...formData,
    });
  }, [formData, pageIndex, pageSize]);

  const tableColumns = [
    { title: "کد درخواست", dataIndex: "id", key: "idCode" },
    {
      title: "آگهی دهنده",
      dataIndex: "requester",
      key: "requester",
    },
    { title: "تلفن همراه", dataIndex: "phoneNumber", key: "phoneNumber" },
    {
      title: "تاریخ",
      dataIndex: "createdDate",
      key: "createdDate",
      render: (createdDate: string) => jalaliDayJsConverter(createdDate),
    },
    { title: "نوع معامله", dataIndex: "category", key: "category" },
    { title: "نوع ملک", dataIndex: "property", key: "property" },
    {
      title: "موقعیت",
      dataIndex: "regions",
      key: "regions",
      render: (regions: string[]) => regions.join("، "),
    },
    { title: "وضعیت", dataIndex: "status", key: "status" },
    {
      title: "سایر موارد",
      dataIndex: "id",
      key: "id",
      render: (id: number) => (
        <Tooltip title={`ویرایش درخواست ${id}`} placement="bottom">
          <Button
            className="flex !w-full justify-center"
            size="small"
            color="default"
            variant="link"
            icon={<EditOutlined style={{ fontSize: "20px" }} />}
          />
        </Tooltip>
      ),
    },
  ];

  const onDemandListFormSubmit = (value: IDemandListFormValues) => {
    setPageIndex(1);
    setFormData({
      id: value.demandCode,
      category: value.depositCategory,
      property: value.propertyType,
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
      cityId: value.citySetting?.value,
      statuseType: value.status,
      name: value.bannerUserName,
      phoneNumber: value.bannerUserPhone,
    });
  };

  return {
    demandListForm,
    onDemandListFormSubmit,
    tableColumns,
    demandList,
    demandListResponse,
    stateId,
    loading,
    setFromDate,
    setToDate,
    fromDate,
    toDate,
    pageIndex,
    setPageIndex,
    pageSize,
    setPageSize,
  };
};
