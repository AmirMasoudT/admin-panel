"use client";
import disableAfterEndDate from "@/utils/disableAfterEndDate";
import disableBeforeStartDate from "@/utils/disableBeforeStartDate";
import { HomeFilled, SearchOutlined } from "@ant-design/icons";
import { Button, Card, Col, Divider, Form, Input, Row, Select } from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import { Dayjs } from "dayjs";
import { useIndependentReportProperty } from "../hooks/useIndependentReportProperty";
import DeltaTable from "@/components/DeltaTable";
import DeltaTextBox from "@/components/DeltaTextBox";
import AgencyPropertyReportSummary from "../../reportProperty/views/AgencyPropertyReportSummary";

const Index = () => {
  const {
    fromDate,
    setFromDate,
    setToDate,
    toDate,
    submitHandler,
    columns,
    independentReportProperty,
    independentReportPropertyLoading,
    pageIndex,
    pageSize,
    setPageIndex,
    setPageSize,
  } = useIndependentReportProperty();

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="independentReportProperty"
          layout="vertical"
          initialValues={{}}
          onFinish={submitHandler}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={12}>
              <Form.Item label="نام مشاور" name="name">
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="نام مستعار" name="nickName">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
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
            <Col span={8}>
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
            <Col span={8} className="text-end">
              <Button
                type="primary"
                icon={<SearchOutlined />}
                htmlType="submit"
              >
                جستجو
              </Button>
            </Col>
          </Row>
        </Form>
        <DeltaTable
          columns={columns}
          current={pageIndex}
          data={independentReportProperty?.data?.items?.items}
          loading={independentReportPropertyLoading}
          pageSize={pageSize}
          setPageIndex={setPageIndex}
          setPageSize={setPageSize}
          title="گزارش ملاک مشاور مستقل"
          total={
            independentReportProperty?.data?.items?.pagination?.count as number
          }
        />
      </Card>
      <AgencyPropertyReportSummary
        count={
          independentReportProperty?.data?.items?.pagination?.count as number
        }
        summary={independentReportProperty?.data?.report}
      />
    </div>
  );
};

export default Index;
