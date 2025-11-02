"use client";
import AgencyAdminList from "@/components/AgencyAdminList/views";
import { AgencyList } from "@/components/AgencyList";
import { AgencyType } from "@/components/AgencyType";
import DeltaTable from "@/components/DeltaTable";
import disableAfterEndDate from "@/utils/disableAfterEndDate";
import disableBeforeStartDate from "@/utils/disableBeforeStartDate";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Row } from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import { Dayjs } from "dayjs";
import { useReportProperty } from "../hooks/useReportProperty";
import AgencyPropertyReportSummary from "./AgencyPropertyReportSummary";

const Index = () => {
  const {
    onAgencyPropertyReportSubmit,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    form,
    loading,
    agencyPropertyReport,
    tableColumns,
    pageIndex,
    setPageIndex,
    pageSize,
    setPageSize,
    agencyType,
  } = useReportProperty();

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="reportProperty"
          form={form}
          layout="vertical"
          onFinish={onAgencyPropertyReportSubmit}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={8}>
              <Form.Item label="نوع آژانس" name="agencyType">
                <AgencyType />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نام آژانس" name="agencyName">
                <AgencyList agencyType={agencyType ?? ""} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نام مشاور" name="consultantName">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نام مستعار" name="nickname">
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
          columns={tableColumns}
          data={agencyPropertyReport?.data?.items?.items}
          loading={loading}
          current={pageIndex}
          pageSize={pageSize}
          setPageIndex={setPageIndex}
          setPageSize={setPageSize}
          title="گزارش املاک مشاوران آژانس"
          total={agencyPropertyReport?.data?.items?.pagination?.count ?? 0}
        />
      </Card>
      <AgencyPropertyReportSummary
        summary={agencyPropertyReport?.data?.report}
        count={agencyPropertyReport?.data?.items?.pagination?.count ?? 0}
      />
    </div>
  );
};

export default Index;
