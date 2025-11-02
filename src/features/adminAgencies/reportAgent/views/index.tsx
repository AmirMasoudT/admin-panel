"use client";
import disableAfterEndDate from "@/utils/disableAfterEndDate";
import disableBeforeStartDate from "@/utils/disableBeforeStartDate";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Row, Select } from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import { Dayjs } from "dayjs";
import { useAgencyConsultantDepositReport } from "../hooks/useAgencyConsultantDepositReport";
import DeltaTable from "@/components/DeltaTable";
import DepositStatus from "@/components/DepositStatus/views";
import { AgencyList } from "@/components/AgencyList";
import AgencyAdminList from "@/components/AgencyAdminList/views";
import { AgencyType } from "@/components/AgencyType";

const Index = () => {
  const {
    fromDate,
    setFromDate,
    setToDate,
    toDate,
    submitHandler,
    agencyConsultantDepositReport,
    columns,
    loading,
    pageIndex,
    pageSize,
    setPageIndex,
    setPageSize,
  } = useAgencyConsultantDepositReport();

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="reportProperty"
          layout="vertical"
          initialValues={{}}
          onFinish={submitHandler}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={8}>
              <Form.Item label="وضعیت" name="status">
                <DepositStatus />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نوع آژانس" name="agencyType">
                <AgencyType />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نام آژانس" name="agencyName">
                <AgencyList />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="کد ملک" name="propertyCode">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نام کاربر" name="userName">
                <Input />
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
              <Form.Item label="نام ادمین" name="adminName">
                <AgencyAdminList />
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
          data={agencyConsultantDepositReport?.data?.data?.items?.items}
          loading={loading}
          pageSize={pageSize}
          setPageIndex={setPageIndex}
          setPageSize={setPageSize}
          title="لیست املاک مشاورین آژانس"
          total={
            agencyConsultantDepositReport?.data?.data?.items.pagination
              ?.count as number
          }
        />
      </Card>
    </div>
  );
};

export default Index;
