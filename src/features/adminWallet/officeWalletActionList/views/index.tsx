"use client";
import disableAfterEndDate from "@/utils/disableAfterEndDate";
import disableBeforeStartDate from "@/utils/disableBeforeStartDate";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Row, Select } from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import { Dayjs } from "dayjs";
import { useOfficeWalletActionList } from "../hooks/useOfficeWalletActionList";
import DeltaTable from "@/components/DeltaTable";
import { AgencyType } from "@/components/AgencyType";
import { TransactionTypes } from "@/components/TransactionType";
import { ChangeStatus } from "@/components/ChangeStatus";

const { Option } = Select;

const Index = () => {
  const {
    fromDate,
    setFromDate,
    setToDate,
    toDate,
    columns,
    officeWalletActionList,
    officeWalletActionListLoading,
    setPageIndex,
    setPageSize,
    pageIndex,
    pageSize,
    submitHandler,
  } = useOfficeWalletActionList();

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="officeWalletActionList"
          layout="vertical"
          onFinish={submitHandler}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle">
            <Col span={6}>
              <Form.Item label="تلفن همراه" name="phoneNumber">
                <Input />
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item label="نام" name="name">
                <Input />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="نام‌خانوادگی" name="family">
                <Input />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="از تاریخ" name="fromDate">
                <DatePicker
                  onChange={(date: Dayjs | null) => setFromDate(date)}
                  disabledDate={(currentDate: Dayjs) =>
                    disableAfterEndDate({ currentDate, toDate: toDate })
                  }
                  format="YYYY/MM/DD"
                  className="w-full"
                  placeholder="روز / ماه / سال"
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="تا تاریخ" name="toDate">
                <DatePicker
                  onChange={(date: Dayjs | null) => setToDate(date)}
                  disabledDate={(currentDate: Dayjs) =>
                    disableBeforeStartDate({ currentDate, fromDate: fromDate })
                  }
                  format="YYYY/MM/DD"
                  className="w-full"
                  placeholder="روز / ماه / سال"
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="نوع آژانس" name="agencyType">
                <AgencyType />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="وضعیت" name="status">
                <ChangeStatus />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="نوع تراکنش" name="transactionType">
                <TransactionTypes />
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
          columns={columns}
          current={pageIndex}
          data={officeWalletActionList?.items}
          loading={officeWalletActionListLoading}
          pageSize={pageSize}
          setPageIndex={setPageIndex}
          setPageSize={setPageSize}
          title="لیست تراکنش آژانس"
          total={officeWalletActionList?.pagination?.count as number}
        />
      </Card>
    </div>
  );
};

export default Index;
