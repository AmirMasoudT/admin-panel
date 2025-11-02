import {
  gregorianDateFormatter,
  jalaliDayJsConverter,
} from "@/utils/dateConverter";
import { Button, Form, TableProps, Tooltip } from "antd";
import { Dayjs } from "dayjs";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MdEdit } from "react-icons/md";
import { getIndependentAgentList } from "../helper/controller";
import {
  IGetIndependentAgentListFillters,
  IGetIndependentAgentListFormData,
  IIndependentAgentList,
  IIndependentAgentListDataItem,
} from "../interface";
import { EditOutlined } from "@ant-design/icons";
export const useIndependentAgentList = () => {
  const independentAgentStatus: { label: string; value: string }[] = [
    { label: "فعال", value: "1" },
    { label: "غیرفعال", value: "2" },
  ];
  const columns: TableProps<IIndependentAgentListDataItem>["columns"] = [
    {
      title: "نام و نام خانوادگی",
      key: "fullName",
      dataIndex: "fullName",
    },
    {
      title: "تلفن همراه مشاور",
      key: "phoneNumber",
      dataIndex: "phoneNumber",
    },
    {
      title: "شهر محل فعالیت",
      key: "location",
      dataIndex: "location",
    },
    {
      title: "تاریخ عضویت	",
      key: "registeredDate",
      dataIndex: "registeredDate",
      render: (text) => jalaliDayJsConverter(text),
    },
    {
      title: "وضعیت",
      key: "disabled",
      dataIndex: "disabled",
      render: (text) => (text ? "فعال" : "غیرفعال"),
    },
    {
      title: "کیف",
      key: "walletBalance",
      dataIndex: "walletBalance",
    },
    {
      title: "سایر موارد",
      key: "id",
      dataIndex: "id",
      render: (id: number) => (
        <Tooltip title={`ویرایش مشاور مستقل ${id}`} placement="bottom">
          <Link href={`/adminAgencies/independentAgentList/${id}`}>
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

  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [formData, setFormData] = useState<IGetIndependentAgentListFormData>();
  const [independentAgentList, setIndependentAgentList] =
    useState<IIndependentAgentList>();
  const [independentAgentListLoading, setIndependentAgentListLoading] =
    useState(false);

  const [form] = Form.useForm();
  const stateId = Form.useWatch("province", form)?.value;
  const cityId = Form.useWatch("city", form)?.value;

  useEffect(() => {
    getIndependentAgentList({
      setData: setIndependentAgentList,
      setLoading: setIndependentAgentListLoading,
      pageIndex: pageIndex,
      pageSize: pageSize,
      ...formData,
    });
  }, [formData, pageIndex, pageSize]);

  const submitHandler = (values: IGetIndependentAgentListFillters) => {
    setPageIndex(1);
    setFormData({
      CityId: values?.city?.value,
      FromDate: gregorianDateFormatter(
        values?.fromDate?.$D,
        values?.fromDate?.$M,
        values?.fromDate?.$y
      ),
      FullName: values?.name,
      PhoneNumber: values?.phone,
      RegionId: values?.region?.value,
      StateId: values?.province?.value,
      ToDate: gregorianDateFormatter(
        values?.toDate?.$D,
        values?.toDate?.$M,
        values?.toDate?.$y
      ),
      Disabled:
        values?.status === "1" ? true : values?.status === "2" ? false : "",
    });
  };

  return {
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    form,
    stateId,
    cityId,
    submitHandler,
    pageIndex,
    setPageIndex,
    pageSize,
    setPageSize,
    independentAgentList,
    setIndependentAgentList,
    independentAgentListLoading,
    setIndependentAgentListLoading,
    columns,
    independentAgentStatus,
  };
};
