"use client";
import disableAfterEndDate from "@/utils/disableAfterEndDate";
import disableBeforeStartDate from "@/utils/disableBeforeStartDate";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Card, Checkbox, Col, Form, Input, Row, Select } from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import { Dayjs } from "dayjs";
import { useState } from "react";

const { Option } = Select;

type OptionType = { value: string; label: string };

const provinceOptions: OptionType[] = [
  { value: "-1", label: "همه موارد" },
  { value: "3", label: "آذربایجان شرقی" },
  { value: "4", label: "آذربایجان غربی" },
  { value: "5", label: "اردبیل" },
  { value: "6", label: "اصفهان" },
  { value: "32", label: "البرز" },
  { value: "7", label: "ایلام" },
  { value: "8", label: "بوشهر" },
  { value: "2", label: "تهران" },
  { value: "13", label: "چهارمحال و بختیاری" },
  { value: "11", label: "خراسان جنوبی" },
  { value: "10", label: "خراسان رضوی" },
  { value: "9", label: "خراسان شمالی" },
  { value: "12", label: "خوزستان" },
  { value: "16", label: "زنجان" },
  { value: "15", label: "سمنان" },
  { value: "14", label: "سیستان و بلوچستان" },
  { value: "17", label: "فارس" },
  { value: "18", label: "قزوین" },
  { value: "30", label: "قم" },
  { value: "20", label: "کردستان" },
  { value: "22", label: "کرمان" },
  { value: "19", label: "کرمانشاه" },
  { value: "21", label: "کهگیلویه و بویراحمد" },
  { value: "23", label: "گلستان" },
  { value: "24", label: "گیلان" },
  { value: "25", label: "لرستان" },
  { value: "27", label: "مازندران" },
  { value: "26", label: "مرکزی" },
  { value: "28", label: "هرمزگان" },
  { value: "31", label: "همدان" },
  { value: "29", label: "یزد" },
];

const requestStatusOptions: OptionType[] = [
  { value: "1", label: "آرشیو شده" },
  { value: "2", label: "حذف شده" },
  { value: "3", label: "قابل بررسی" },
];

const Index = () => {
  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="agenciesRequestList"
          layout="vertical"
          initialValues={{}}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={8}>
              <Form.Item label="نام مدیر مسئول آژانس" name="agancyDirector">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نام آژانس" name="agancyName">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="تلفن همراه مدیر مسئول"
                name="agancyDirectorPhone"
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="استان" name="province">
                <Select placeholder="انتخاب کنید">
                  {provinceOptions.map((option) => (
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
              <Form.Item label="منطقه" name="region">
                <Select placeholder="انتخاب منطقه"></Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="وضعیت درخواست" name="requestStatus">
                <Select placeholder="انتخاب وضعیت">
                  {requestStatusOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="ایمیل صاحب جواز" name="licenseOwnerEmail">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="تلفن ثابت آژانس" name="agancyPhone">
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
              <Form.Item className="m-0" name="isPaid" valuePropName="checked">
                <Checkbox>پرداخت شده ها</Checkbox>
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
