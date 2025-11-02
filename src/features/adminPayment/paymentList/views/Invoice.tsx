import logo from "@/app/assets/logo.png";
import { PrinterOutlined } from "@ant-design/icons";
import { Button, Card, Col, Flex, Row, Table } from "antd";
import Image from "next/image";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { IPaymentListItems } from "../interface";
import { jalaliDayJsConverter } from "@/utils/dateConverter";

interface IInvoiceProps {
  invoiceData: IPaymentListItems;
}

export default function Invoice({ invoiceData }: IInvoiceProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const reactToPrintFn = useReactToPrint({
    contentRef,
    pageStyle: "@page {margin: 5mm;}",
  });
  const invoiceColumns = [
    {
      title: "ردیف",
      dataIndex: "rowIndex",
      render: (_value: any, _record: any, index: number) => index + 1,
    },
    {
      title: "شرح کالا و خدمات",
      dataIndex: "title",
    },
    {
      title: "مبلغ کل (ریال)",
      dataIndex: "amount",
    },
    {
      title: "مبلغ تخفیف (ریال)",
      dataIndex: "discount",
    },
    {
      title: "مبلغ کل پس از تخفیف (ریال)",
      dataIndex: "amountWithDiscount",
    },
    {
      title: "جمع مالیات و عوارض (ریال)",
      dataIndex: "tax",
    },
    {
      title: "جمع مبلغ کل، مالیات و عوارض (ریال)",
      dataIndex: "totalAmount",
    },
  ];
  return (
    <>
      <div
        ref={contentRef}
        className="font-DanaFanumRegular w-full border border-black mb-2 p-3 flex flex-col gap-2"
      >
        <Flex justify="space-between" align="center">
          <Image src={logo} alt="logo" />
          <span className="font-bold text-lg">صورتحساب فروش کالا و خدمات</span>
          <Flex gap={10} vertical>
            <span>تاریخ: {jalaliDayJsConverter(invoiceData.createdTime)}</span>
            <span>شماره: {invoiceData.invoiceNumber}</span>
          </Flex>
        </Flex>
        <Card
          size="small"
          title="مشخصات فروشنده"
          type="inner"
          className="[&_.ant-card-head-title]:text-center"
        >
          <Row gutter={[24, 24]}>
            <Col span={6}>
              <strong>فروشنده:</strong>{" "}
              {invoiceData.invoiceDetail.sellerData.name}
            </Col>
            <Col span={6}>
              <strong>شناسه ملی:</strong>{" "}
              {invoiceData.invoiceDetail.sellerData.identity}
            </Col>
            <Col span={6}>
              <strong>شماره ثبت:</strong>{" "}
              {invoiceData.invoiceDetail.sellerData.registrantNumber}
            </Col>
            <Col span={6}>
              <strong>شماره اقتصادی:</strong>{" "}
              {invoiceData.invoiceDetail.sellerData.econumicNumber}
            </Col>
            <Col span={12}>
              <strong>نشانی:</strong>{" "}
              {invoiceData.invoiceDetail.sellerData.address}
            </Col>
            <Col span={6}>
              <strong>کدپستی:</strong>{" "}
              {invoiceData.invoiceDetail.sellerData.postalCode}
            </Col>
            <Col span={6}>
              <strong>تلفن:</strong>{" "}
              {invoiceData.invoiceDetail.sellerData.phone}
            </Col>
          </Row>
        </Card>
        <Card
          size="small"
          title="مشخصات خریدار"
          type="inner"
          className="[&_.ant-card-head-title]:text-center"
        >
          <Row gutter={[24, 24]}>
            <Col span={6}>
              <strong>خریدار:</strong> {invoiceData.registrantName}
            </Col>
            <Col span={6}>
              <strong>کد ملی:</strong> {invoiceData.invoiceDetail.nationalCode}
            </Col>
            <Col span={6}>
              <strong>نشانی:</strong> {/*no address from api*/}
            </Col>
            <Col span={6}>
              <strong>تلفن:</strong> {invoiceData.registrantPhone}
            </Col>
          </Row>
        </Card>
        <Table
          size="small"
          rowHoverable={false}
          pagination={false}
          columns={invoiceColumns}
          summary={() => (
            <Table.Summary>
              <Table.Summary.Row>
                <Table.Summary.Cell className="text-end" index={0} colSpan={2}>
                  <strong>جمع کل:</strong>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={1} colSpan={1}>
                  <strong>{invoiceData.invoiceDetail.amount}</strong>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={2} colSpan={1}>
                  <strong>{invoiceData.invoiceDetail.discount}</strong>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={3} colSpan={1}>
                  <strong>
                    {invoiceData.invoiceDetail.amountWithDiscount}
                  </strong>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={4} colSpan={1}>
                  <strong>{invoiceData.invoiceDetail.fee}</strong>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={5} colSpan={1}>
                  <strong>{invoiceData.invoiceDetail.totalAmount}</strong>
                </Table.Summary.Cell>
              </Table.Summary.Row>
            </Table.Summary>
          )}
          dataSource={[
            {
              title: invoiceData.transactionType,
              amount: invoiceData.invoiceDetail.amount,
              discount: invoiceData.invoiceDetail.discount,
              amountWithDiscount: invoiceData.invoiceDetail.amountWithDiscount,
              tax: invoiceData.invoiceDetail.fee,
              totalAmount: invoiceData.invoiceDetail.totalAmount,
            },
          ]}
        />
        <Card size="small">
          کل مبلغ قابل پرداخت: {invoiceData.invoiceDetail.totalAmount} ریال
        </Card>
        <Card size="small">توضیحات:</Card>
      </div>
      <Button icon={<PrinterOutlined />} onClick={() => reactToPrintFn()}>
        چاپ فاکتور
      </Button>
    </>
  );
}
