import {
  gregorianDateFormatter,
  jalaliDayJsConverter,
} from "@/utils/dateConverter";
import { FolderFilled, FolderOpenFilled } from "@ant-design/icons";
import { Button } from "antd";
import { Dayjs } from "dayjs";
import { useEffect, useState } from "react";
import { getDepositReportList } from "../helper/controller";
import {
  IDepositReport,
  IDepositReportFormValue,
  IDepositReportParams,
  IPagination,
} from "../interface";

export const useReportList = () => {
  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);
  const [reportList, setReportList] = useState<IDepositReport[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [paginationData, setPaginationData] = useState<IPagination>();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<IDepositReportParams>();
  const [modalData, setModalData] = useState({
    modalOpen: false,
    modalData: [],
  });

  useEffect(() => {
    getDepositReportList({
      setData: setReportList,
      setDepositPagination: setPaginationData,
      setLoading,
      PageIndex: page,
      PageSize: pageSize,
      ...formData,
    });
  }, [formData, page, pageSize]);

  const detailsColumns = [
    { title: "کد ملک", dataIndex: "code", key: "code" },
    { title: "نوع معامله", dataIndex: "category", key: "category" },
    { title: "نوع ملک", dataIndex: "property", key: "property" },
    { title: "نام ادمین", dataIndex: "adminName", key: "adminName" },
    { title: "وضعیت", dataIndex: "status", key: "status" },
    {
      title: "تاریخ",
      dataIndex: "createdDate",
      key: "createdDate",
      render: (createdDate: string) =>
        [
          jalaliDayJsConverter(createdDate.split(" ")[0]),
          createdDate.split(" ")[1],
        ].join(" "),
    },
  ];

  const tableColumns = [
    { title: "کد ملک", dataIndex: "code", key: "code" },
    { title: "نوع معامله", dataIndex: "category", key: "category" },
    { title: "نوع ملک", dataIndex: "property", key: "property" },
    { title: "نام کاربر", dataIndex: "fullName", key: "fullName" },
    { title: "وضعیت", dataIndex: "status", key: "status" },
    {
      title: "تاریخ",
      dataIndex: "createdDate",
      key: "createdDate",
      render: (createdDate: string) =>
        [
          jalaliDayJsConverter(createdDate.split(" ")[0]),
          createdDate.split(" ")[1],
        ].join(" "),
    },
    {
      title: "مشاهده سوابق",
      dataIndex: "actions",
      key: "actions",
      render: (_value: any, record: any) => {
        const detailsData = record?.details.map((item: any) => ({
          code: record.code,
          category: record.category,
          property: record.property,
          adminName: item.adminName,
          status: item.status,
          createdDate: item.createdDate,
        }));
        return (
          <>
            <Button
              onClick={() => {
                setModalData({ modalOpen: true, modalData: detailsData });
              }}
              className="flex !w-full justify-center [&_.anticon]:!text-2xl"
              size="small"
              color="default"
              variant="link"
              disabled={detailsData.length === 0}
              icon={
                detailsData.length === 0 ? (
                  <FolderFilled />
                ) : (
                  <FolderOpenFilled />
                )
              }
            />
          </>
        );
      },
    },
  ];
  const onDepositReportFormSubmit = (value: IDepositReportFormValue) => {
    setPage(1);
    setFormData({
      code: value.propertyCode,
      name: value.userName,
      propertyTypeId: value.propertyType,
      categoryTypeId: value.depositCategory,
      status: value.status,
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
    });
  };

  return {
    onDepositReportFormSubmit,
    tableColumns,
    setPage,
    reportList,
    paginationData,
    page,
    loading,
    setPageSize,
    pageSize,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    detailsColumns,
    modalData,
    setModalData,
  };
};
