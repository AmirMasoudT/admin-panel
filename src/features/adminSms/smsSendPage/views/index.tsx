"use client";
import disableAfterEndDate from "@/utils/disableAfterEndDate";
import disableBeforeStartDate from "@/utils/disableBeforeStartDate";
import { CheckOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Col,
  Divider,
  Flex,
  Form,
  Input,
  Row,
  Select,
  Switch,
} from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import TextArea from "antd/es/input/TextArea";
import { Dayjs } from "dayjs";
import { useState } from "react";

const { Option } = Select;

type OptionType = { value: string; label: string };
const agencyTypeOptions: OptionType[] = [
  { value: "0", label: "همه موارد" },
  { value: "1", label: "درون سازمانی" },
  { value: "2", label: "برون سازمانی" },
];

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

const agencyStatusOptions: OptionType[] = [
  { value: "0", label: "همه موارد" },
  { value: "1", label: "فعال" },
  { value: "2", label: "غیر فعال" },
];

const userTypeOptions: OptionType[] = [
  { value: "8", label: "کاربر عادی" },
  { value: "26", label: "مشاور آژانس" },
  { value: "25", label: "مدیر آژانس" },
];

const Index = () => {
  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);
  const [smsSentStatus] = Form.useForm();
  const [smsInfo] = Form.useForm();

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="smsSendPage"
          form={smsSentStatus}
          layout="vertical"
          initialValues={{ userType: "8", agencyStatus: "0" }}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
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
              <Form.Item label="نوع کاربران" name="userType">
                <Select placeholder="انتخاب کنید" allowClear>
                  {userTypeOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نوع آژانس" name="agencyType">
                <Select placeholder="انتخاب کنید" allowClear>
                  {agencyTypeOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="وضعیت آژانس" name="agencyStatus">
                <Select placeholder="انتخاب کنید" allowClear>
                  {agencyStatusOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={4}>
              <Form.Item label="تاریخ عضویت (از)" name="fromDate">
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
              <Form.Item label="تاریخ عضویت (تا)" name="toDate">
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
            <Col span={4}>
              <Form.Item label="تعداد روز عدم فعالیت" name="inactiveDays">
                <Input />
              </Form.Item>
            </Col>
            <Col span={4}>
              <Form.Item label="تعداد ملک کمتر از" name="propertyCountLess">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8} className="text-end">
              <Button
                type="primary"
                size="large"
                icon={<CheckOutlined />}
                htmlType="submit"
              >
                بررسی وضعیت ارسال پیامک
              </Button>
            </Col>
          </Row>
        </Form>
        <Divider>بخش مربوط به اطلاعات پیامک</Divider>
        <Form
          name="smsInfo"
          layout="vertical"
          form={smsInfo}
          initialValues={{
            smsText: "کاربر عزیز $، با سلام به ما سر بزنید",
            testSmsNumbers: "09122401758,09123852311",
          }}
        >
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={12}>
              <Form.Item
                label="متن پیامک"
                name="smsText"
                help="در کل متن بجای نام کاربر علامت $ استفاده گردد"
              >
                <TextArea />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="شماره های ارسال پیامک آزمایشی"
                name="testSmsNumbers"
                help="برای جداسازی شماره ها از کاراکتر , استفاده گردد"
              >
                <TextArea />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="عنوان پیامک"
                name="smsTitle"
                help="انتخاب عنوان مناسب برای پیامک"
              >
                <TextArea />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Button
                type="primary"
                size="large"
                icon={<CheckOutlined />}
                htmlType="submit"
              >
                ارسال پیامک آزمایشی
              </Button>
            </Col>
          </Row>
        </Form>
        <Flex gap="middle">
          <Switch />
          <span>تایید ارسال پیامک</span>
        </Flex>
        <Button
          className="mt-6"
          type="primary"
          size="large"
          icon={<CheckOutlined />}
          disabled
        >
          ارسال پیامک
        </Button>
      </Card>
    </div>
  );
};

export default Index;
