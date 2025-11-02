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

const bannerPositionOptions: OptionType[] = [
  { value: "1", label: "بنر صفحه اصلی" },
  { value: "2", label: "بنر جزئیات ملک" },
  { value: "5", label: "بنر صفحه اصلی شهرها جایگاه 1" },
  { value: "6", label: "بنر لیست جستجو" },
  { value: "13", label: "بنر لیست آگهی ها" },
  { value: "16", label: "بنر صفحه سپردن ملک" },
  { value: "17", label: "بنر صفحه شهرهای ساحلی" },
  { value: "18", label: "بنر صفحه جزئیات آگهی" },
  { value: "19", label: "بنر صفحه جالب و دیدنی" },
  { value: "20", label: "بنر صفحه اخبار ملکی" },
  { value: "23", label: "جایگاه میانی لیست جستجوی مطالب" },
  { value: "31", label: "بنر مشخصات سازندگان" },
  { value: "32", label: "بنر ثبت سازنده" },
  { value: "33", label: "بنر صفحه اصلی پنل مشاوران مستقل" },
  { value: "35", label: "لیست ویدیوها" },
  { value: "36", label: "بنر جزئیات ویدیوها" },
  { value: "37", label: "بنر جزئیات ملک" },
  { value: "38", label: "بنر صفحه اصلی شهرها جایگاه 2" },
  { value: "39", label: "بنر صفحه اصلی شهرها جایگاه 3" },
  { value: "40", label: "بنر صفحه اصلی شهرها جایگاه 4" },
  { value: "41", label: "جایگاه سایر آگهی های ویژه" },
  { value: "50", label: "نمایش در نیازمندیهای اپلیکیشن مجله" },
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

const bannerStatusOptions: OptionType[] = [
  { value: "-2", label: "همه موارد" },
  { value: "4", label: "غیر فعال شده" },
  { value: "5", label: "فعال شده" },
  { value: "-1", label: "منقضی شده" },
];

const Index = () => {
  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="bannerList"
          layout="vertical"
          initialValues={{}}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={8}>
              <Form.Item label="کد آگهی" name="bannerCode">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="آگهی دهنده" name="bannerOwner">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="عنوان آگهی" name="bannerTitle">
                <Input />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item label="جایگاه آگهی" name="bannerPosition">
                <Select placeholder="انتخاب کنید" allowClear>
                  {bannerPositionOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item label="وضعیت آگهی" name="bannerStatus">
                <Select placeholder="انتخاب کنید">
                  {bannerStatusOptions.map((option) => (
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
                <Select placeholder="انتخاب کنید"></Select>
              </Form.Item>
            </Col>
            <Col span={24} className="text-end translate-y-2">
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
