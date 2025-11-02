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
const dealKindOptions: OptionType[] = [
  { value: "-1", label: "همه موارد" },
  { value: "1", label: "خرید" },
  { value: "2", label: "اجاره" },
  { value: "3", label: "مشارکت در ساخت" },
  { value: "5", label: "سرقفلي" },
];

const depositKindOptions: OptionType[] = [
  { value: "-1", label: "همه موارد" },
  { value: "1", label: "آپارتمان" },
  { value: "2", label: "آپارتمان اداری" },
  { value: "3", label: "آپارتمان موقعیت اداری" },
  { value: "4", label: "خانه - ویلا" },
  { value: "5", label: "خانه ، ویلا ، کلنگی" },
  { value: "6", label: "مجتمع آپارتمانی ، مستغلات" },
  { value: "7", label: "زمین" },
  { value: "8", label: "تجاری ، مغازه" },
  { value: "13", label: "باغ و باغچه" },
  { value: "14", label: "صنعتی و زراعی" },
  { value: "16", label: "مشارکت درساخت" },
];

const statusOptions: OptionType[] = [{ value: "11", label: "احتمال تکرار" }];

const Index = () => {
  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="depositRepeatList"
          layout="vertical"
          initialValues={{
            province: "-1",
          }}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={8}>
              <Form.Item label="نوع معامله" name="dealKind">
                <Select placeholder="انتخاب کنید" allowClear>
                  {dealKindOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نوع ملک" name="depositKind">
                <Select placeholder="انتخاب کنید" allowClear>
                  {depositKindOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="وضعیت" name="status">
                <Select placeholder="انتخاب کنید">
                  {statusOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item label="شهر" name="city">
                <Select placeholder="انتخاب شهر"></Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="محله، خیابان اصلی" name="region">
                <Input />{" "}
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
              <Form.Item label="نام مالک/مشاور" name="agentName">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="تلفن همراه" name="phoneNum">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8} className="text-end translate-y-2">
              <Button
                type="primary"
                size="large"
                icon={<SearchOutlined />}
                htmlType="submit"
              >
                جستجو
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

export default Index;
