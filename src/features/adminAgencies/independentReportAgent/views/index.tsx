"use client";
import disableAfterEndDate from "@/utils/disableAfterEndDate";
import disableBeforeStartDate from "@/utils/disableBeforeStartDate";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Row, Select } from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import { Dayjs } from "dayjs";
import { useIndependentReportAgent } from "../hooks/useIndependentReportAgent";
import { IOptions } from "@/components/Cities/interface";
import DeltaTable from "@/components/DeltaTable";

const { Option } = Select;

const Index = () => {
  const {
    fromDate,
    setFromDate,
    setToDate,
    toDate,
    status,
    statusLoading,
    submitHandler,
    columns,
    independentReportAgent,
    independentReportAgentLoading,
    pageIndex,
    pageSize,
    setPageIndex,
    setPageSize,
  } = useIndependentReportAgent();

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="independentReportAgent"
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
                <Select
                  placeholder="انتخاب کنید"
                  allowClear
                  loading={statusLoading}
                >
                  {status.map((option: IOptions) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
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
          data={independentReportAgent?.data?.items?.items}
          loading={independentReportAgentLoading}
          pageSize={pageSize}
          setPageIndex={setPageIndex}
          setPageSize={setPageSize}
          title="لیست املاک مشاور مستقل"
          total={
            independentReportAgent?.data?.items?.pagination?.count as number
          }
        />
      </Card>
    </div>
  );
};

export default Index;
