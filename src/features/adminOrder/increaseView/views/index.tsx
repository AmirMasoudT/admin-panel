"use client";
import disableAfterEndDate from "@/utils/disableAfterEndDate";
import disableBeforeStartDate from "@/utils/disableBeforeStartDate";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Row, Select } from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import { Dayjs } from "dayjs";
import { useState } from "react";

const { Option } = Select;

type OptionType = { value: string; label: string };

const increaseTypeOptions: OptionType[] = [{ value: "0", label: "همه موارد" }];

const orderStatusOptions: OptionType[] = [
  { value: "0", label: "همه موارد" },
  { value: "1", label: "انجام شده" },
  { value: "2", label: "انجام نشده" },
];

const Index = () => {
  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="increaseView"
          layout="vertical"
          initialValues={{ increaseType: "0", orderStatus: "0" }}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={6}>
              <Form.Item label="نوع افزایش" name="increaseType">
                <Select placeholder="انتخاب کنید">
                  {increaseTypeOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="وضعیت سفارش" name="orderStatus">
                <Select placeholder="انتخاب کنید">
                  {orderStatusOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="کد ملک" name="depositCode">
                <Input />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="تلفن همراه" name="phoneNumber">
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
                ></DatePicker>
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
                ></DatePicker>
              </Form.Item>
            </Col>
            <Col span={12}>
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
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

export default Index;
