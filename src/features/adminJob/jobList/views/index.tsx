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

const jobGroupOptions: OptionType[] = [
  { value: "-1", label: "همه موارد" },
  { value: "1", label: "توسعه نرم افزار و برنامه نویسی" },
  { value: "7", label: "سایر مشاغل" },
  { value: "6", label: "مشاور ملکی - امور معاملاتی" },
  { value: "2", label: "شبکه، سخت افزار و امنیت" },
  { value: "3", label: "دیجتال مارکتینگ و سئو" },
  { value: "4", label: "تولید محتوا و شبکه های اجتماعی" },
  { value: "5", label: "مارکتینگ، بازاریابی و فروش" },
];

const statusOptions: OptionType[] = [
  { value: "-1", label: "همه موارد" },
  { value: "1", label: "فعال شده" },
  { value: "3", label: "غیر فعال شده" },
  { value: "5", label: "حذف منطقی" },
];

const Index = () => {
  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="jobList"
          layout="vertical"
          initialValues={{}}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={8}>
              <Form.Item label="گروه شغل" name="jobGroup">
                <Select placeholder="انتخاب کنید" allowClear>
                  {jobGroupOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="کد شغل" name="jobCode">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="عنوان شغل" name="jobTitle">
                <Input />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item label="وضعیت" name="status">
                <Select placeholder="انتخاب کنید" allowClear>
                  {statusOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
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

            <Col span={8} className="text-end">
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
