"use client";
import DeltaTable from "@/components/DeltaTable";
import disableAfterEndDate from "@/utils/disableAfterEndDate";
import disableBeforeStartDate from "@/utils/disableBeforeStartDate";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Modal, Row, Select } from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import { Dayjs } from "dayjs";
import { usePaymentList } from "../hooks/usePaymentList";
import { IPaymentListItems } from "../interface";
import Invoice from "./Invoice";

const Index = () => {
  const {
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
  } = usePaymentList();
  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="paymentList"
          layout="vertical"
          initialValues={{}}
          onFinish={onFormSubmit}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={8}>
              <Form.Item label="کد (آگهی/ ملک/ درخواست)" name="code">
                <Input allowClear />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نوع پرداختی" name="paymentType">
                <Select
                  loading={loadingTransactionTypes}
                  placeholder="انتخاب کنید"
                  options={transactionTypes}
                  allowClear
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="روش پرداخت" name="paymentMethod">
                <Select
                  loading={loadingPaymentWays}
                  placeholder="انتخاب نوع پرداخت"
                  options={paymentWays}
                  allowClear
                />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item label="شماره (فیش/ پیگیری)" name="paymentNumber">
                <Input allowClear />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نام ثبت کننده" name="registerName">
                <Input allowClear />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="تلفن همراه" name="phoneNumber">
                <Input allowClear />
              </Form.Item>
            </Col>
            <Col span={4}>
              <Form.Item label="از تاریخ" name="fromDate">
                <DatePicker
                  onChange={(date: Dayjs | null) => setFromDate(date)}
                  disabledDate={(currentDate: Dayjs) =>
                    disableAfterEndDate({ currentDate, toDate: toDate })
                  }
                  format="YYYY/MM/DD"
                  className="w-full"
                  placeholder="روز / ماه / سال"
                ></DatePicker>
              </Form.Item>
            </Col>
            <Col span={4}>
              <Form.Item label="تا تاریخ" name="toDate">
                <DatePicker
                  onChange={(date: Dayjs | null) => setToDate(date)}
                  disabledDate={(currentDate: Dayjs) =>
                    disableBeforeStartDate({ currentDate, fromDate: fromDate })
                  }
                  format="YYYY/MM/DD"
                  className="w-full"
                  placeholder="روز / ماه / سال"
                ></DatePicker>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="شماره (فاکتور)" name="receiptNumber">
                <Input allowClear />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="مبلغ" name="paymentAmount">
                <Input allowClear />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="وضعیت پرداختی" name="paymentStatus">
                <Select
                  loading={loadingTransactionStatuses}
                  placeholder="انتخاب وضعیت پرداخت"
                  options={transactionStatuses}
                  allowClear
                />
              </Form.Item>
            </Col>
          </Row>
          <div className="text-end">
            <Button
              type="primary"
              size="large"
              icon={<SearchOutlined />}
              htmlType="submit"
            >
              جستجو
            </Button>
          </div>
        </Form>
        <DeltaTable
          current={pageIndex}
          data={paymentList?.items?.items}
          loading={loading}
          pageSize={pageSize}
          setPageIndex={setPageIndex}
          setPageSize={setPageSize}
          title="لیست پرداختی ها"
          columns={tableColumns}
          keysNotToPrint={["actions"]}
          total={paymentList?.items?.pagination?.count as number}
        />
      </Card>
      <Modal
        width="100vw"
        open={modalOpen}
        onCancel={() => {
          setModalOpen(false);
          setInvoiceData({} as IPaymentListItems);
        }}
        onClose={() => {
          setModalOpen(false);
          setInvoiceData({} as IPaymentListItems);
        }}
        footer={null}
        title="فاکتور"
      >
        <Invoice invoiceData={invoiceData as IPaymentListItems} />
      </Modal>
    </div>
  );
};

export default Index;
