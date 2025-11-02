import {
  gregorianDateFormatter,
  jalaliDayJsConverter,
} from "@/utils/dateConverter";
import { EditOutlined } from "@ant-design/icons";
import { Button, Form, Tooltip } from "antd";
import { TableProps } from "antd/lib";
import { Dayjs } from "dayjs";
import { useEffect, useState } from "react";
import { getBlackListDeposits } from "../helper/controller";
import {
  IBlackListDeposits,
  IBlackListDepositsFillter,
  IBlackListDepositsFormData,
  IBlackListDepositsItem,
} from "../interface";

import Link from "next/link";

export const useDepositBlackList = () => {
  const columns: TableProps<IBlackListDepositsItem>["columns"] = [
    {
      key: "code",
      dataIndex: "code",
      title: "کد ملک",
    },
    {
      key: "fullName",
      dataIndex: "fullName",
      title: "نام و نام خانوادگی مالک/مشاور	",
    },
    {
      key: "phonenumber",
      dataIndex: "phonenumber",
      title: "تلفن همراه",
    },
    {
      key: "createdDate",
      dataIndex: "createdDate",
      title: "تاریخ",
      render: (text) => jalaliDayJsConverter(text),
    },
    {
      key: "category",
      dataIndex: "category",
      title: "نوع معامله",
    },
    {
      key: "property",
      dataIndex: "property",
      title: "نوع ملک	",
    },
    {
      key: "location",
      dataIndex: "location",
      title: "موقعیت",
    },
    {
      key: "imageCount",
      dataIndex: "imageCount",
      title: "تصاویر",
    },
    {
      key: "id",
      dataIndex: "id",
      title: "سایر موارد",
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

  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);
  const [blackListDeposits, setBlackListDeposits] =
    useState<IBlackListDeposits>();
  const [blackListDepositsLoading, setBlackListDepositsLoading] =
    useState(false);
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [formData, setFormData] = useState<IBlackListDepositsFormData>();

  const [form] = Form.useForm();
  const province = Form.useWatch("province", form)?.value;
  const city = Form.useWatch("city", form)?.value;

  useEffect(() => {
    getBlackListDeposits({
      setData: setBlackListDeposits,
      setLoading: setBlackListDepositsLoading,
      PageIndex: pageIndex,
      PageSize: pageSize,
      categoryTypeId: formData?.categoryTypeId,
      cityId: formData?.cityId,
      code: formData?.code,
      fromDate: formData?.fromDate,
      name: formData?.name,
      propertyTypeId: formData?.propertyTypeId,
      regionId: formData?.regionId,
      stateId: formData?.stateId,
      toDate: formData?.toDate,
    });
  }, [formData, pageIndex, pageSize]);

  const submitHandler = (values: IBlackListDepositsFillter) => {
    setPageIndex(1);
    setFormData({
      categoryTypeId: values?.dealKind,
      cityId: values?.city?.value,
      code: values?.depositCode,
      fromDate: gregorianDateFormatter(
        values?.fromDate?.$D,
        values?.fromDate?.$M,
        values?.fromDate?.$y
      ),
      name: values?.agentName,
      propertyTypeId: values?.depositKind,
      regionId: values?.region?.value,
      stateId: values?.province?.value,
      toDate: gregorianDateFormatter(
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
    form,
    setToDate,
    province,
    city,
    submitHandler,
    blackListDeposits,
    blackListDepositsLoading,
    pageIndex,
    setPageIndex,
    pageSize,
    setPageSize,
    columns,
  };
};
