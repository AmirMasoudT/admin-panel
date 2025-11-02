import { ProfileOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";
import {
  IOptions,
  IPaymentListData,
  IPaymentListItems,
  ITransactionFilters,
  ITransactionFormValues,
} from "../interface";

import {
  gregorianDateFormatter,
  jalaliDayJsConverter,
} from "@/utils/dateConverter";
import { Button } from "antd";
import { Dayjs } from "dayjs";
import {
  getPaymentList,
  getPaymentWays,
  getTransactionStatuses,
  getTransactionTypes,
} from "../helper/controller";

export const usePaymentList = () => {
  const [loading, setLoading] = useState(false);
  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);
  const [paymentList, setPaymentList] = useState<IPaymentListData>();
  const [transactionTypes, setTransactionTypes] = useState<IOptions[]>([]);
  const [transactionStatuses, setTransactionStatuses] = useState<IOptions[]>(
    []
  );
  const [loadingTransactionTypes, setLoadingTransactionTypes] =
    useState<boolean>(false);
  const [loadingTransactionStatuses, setLoadingTransactionStatuses] =
    useState<boolean>(false);
  const [loadingPaymentWays, setLoadingPaymentWays] = useState<boolean>(false);
  const [paymentWays, setPaymentWays] = useState<IOptions[]>([]);
  const [formData, setFormData] = useState<ITransactionFilters>();
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [modalOpen, setModalOpen] = useState(false);
  const [invoiceData, setInvoiceData] = useState<IPaymentListItems>();

  const tableColumns = [
    { title: "کد (آگهی/ ملک)", dataIndex: "depositCode", key: "depositCode" },
    {
      title: "شماره(فاکتور)",
      dataIndex: "invoiceNumber",
      key: "invoiceNumber",
    },
    { title: "شماره (فیش/پیگیری)", dataIndex: "trackId", key: "trackId" },
    {
      title: "عنوان پرداخت	",
      dataIndex: "transactionType",
      key: "transactionType",
    },
    { title: "مبلغ(تومان)", dataIndex: "amount", key: "amount" },
    { title: "روش پرداخت", dataIndex: "paymentWay", key: "paymentWay" },
    {
      title: "وضعیت پرداخت",
      dataIndex: "transactionStatus",
      key: "transactionStatus",
    },
    {
      title: "نام ثبت کننده",
      dataIndex: "registrantName",
      key: "registrantName",
    },
    {
      title: "شماره تلفن",
      dataIndex: "registrantPhone",
      key: "registrantPhone",
    },
    {
      title: "تاریخ واریز",
      dataIndex: "createdTime",
      key: "createdTime",
      render: (createdTime: string) => jalaliDayJsConverter(createdTime),
    },
    {
      title: "مشاهده فاکتور",
      dataIndex: "actions",
      key: "actions",
      render: (_value: any, record: IPaymentListItems) => {
        return (
          <Button
            onClick={() => {
              setModalOpen(true);
              setInvoiceData(record);
            }}
            className="flex !w-full justify-center"
            size="small"
            color="default"
            variant="link"
            icon={<ProfileOutlined style={{ fontSize: "20px" }} />}
          />
        );
      },
    },
  ];

  useEffect(() => {
    getTransactionTypes(setLoadingTransactionTypes, setTransactionTypes);
    getTransactionStatuses(
      setLoadingTransactionStatuses,
      setTransactionStatuses
    );
    getPaymentWays(setLoadingPaymentWays, setPaymentWays);
  }, []);

  useEffect(() => {
    getPaymentList({
      setData: setPaymentList,
      setLoading,
      PageIndex: pageIndex,
      PageSize: pageSize,
      ...formData,
    });
  }, [formData, pageIndex, pageSize]);

  const onFormSubmit = (values: ITransactionFormValues) => {
    setPageIndex(1);
    setFormData({
      depositCode: values.code,
      invoiceNumber: values.receiptNumber,
      trackId: values.paymentNumber,
      registrantName: values.registerName,
      registrantPhone: values.phoneNumber,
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
      Amount: Number(values.paymentAmount),
      TrancationTypeId: values.paymentType,
      TrancationStatuseId: values.paymentStatus,
      PaymentWayId: values.paymentMethod,
    });
  };

  return {
    loading,
    onFormSubmit,
    tableColumns,
    paymentList,
    transactionTypes,
    transactionStatuses,
    paymentWays,
    pageIndex,
    setPageIndex,
    pageSize,
    setPageSize,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    loadingTransactionTypes,
    loadingTransactionStatuses,
    loadingPaymentWays,
    modalOpen,
    setModalOpen,
    setInvoiceData,
    invoiceData,
  };
};
