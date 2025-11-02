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
const roleOptions: OptionType[] = [
  { value: "-1", label: "همه موارد" },
  { value: "73", label: "تاسیساتی" },
  { value: "72", label: "خدماتی" },
  { value: "68", label: "سرپرست" },
  { value: "86", label: "صاحب جواز" },
  { value: "74", label: "کاربر عادی" },
  { value: "88", label: "کاربر مشارکت در ساخت" },
  { value: "84", label: "کاربران دفتر اسناد رسمی" },
  { value: "70", label: "کارشناس" },
  { value: "71", label: "کارمند" },
  { value: "87", label: "مباشر" },
  { value: "61", label: "مدیر" },
  { value: "85", label: "مدیر آژانس" },
  { value: "63", label: "مدیر معاملات" },
  { value: "69", label: "مشاور" },
  { value: "62", label: "معاون" },
  { value: "89", label: "منشی" },
];

const statusOptions: OptionType[] = [
  { value: "-1", label: "همه موارد" },
  { value: "3", label: "آزمایشی" },
  { value: "4", label: "حذف منطقی" },
  { value: "2", label: "غیر فعال" },
  { value: "1", label: "فعال" },
];

const agencyNameOptions: OptionType[] = [
  { value: "-1", label: "همه موارد" },
  { value: "6763", label: "املاک کاخ تچرا" },
  { value: "13586", label: "آژانس خانه ما" },
  { value: "13585", label: "آژانس دارا" },
  { value: "13616", label: "اژانس راسا" },
  { value: "13522", label: "آژانس شهرام" },
  { value: "12793", label: "آسا وی آی پی" },
  { value: "12643", label: "املاک ایران امانیه" },
  { value: "7055", label: "املاک ارم" },
  { value: "6906", label: "املاک استیجاری گنبد" },
  { value: "4209", label: "املاک ایده ال" },
  { value: "4283", label: "املاک جم" },
  { value: "4935", label: "املاک سهند" },
  { value: "5437", label: "امن زاده قره قشلاق" },
  { value: "10512", label: "دفتر اسناد رسمی ۱۶۷ تهران" },
  { value: "10494", label: "دفتر اسناد رسمی ۱۷۵ تهران" },
  { value: "10493", label: "دفتر اسناد رسمی ۱۷۶ تهران" },
  { value: "10479", label: "دفتر اسناد رسمی ۱۹۳ تهران" },
  { value: "10613", label: "دفتر اسناد رسمی شماره 1060 تهران" },
  { value: "10930", label: "دفتر اسناد رسمی شماره 1063 تهران" },
  { value: "10826", label: "دفتر اسناد رسمی شماره 1093 تهران" },
  { value: "10895", label: "دفتر اسناد رسمی شماره 1169 تهران" },
  { value: "10737", label: "دفتر اسناد رسمی شماره 1184 تهران" },
  { value: "10918", label: "دفتر اسناد رسمی شماره 1187 تهران" },
  { value: "10620", label: "دفتر اسناد رسمی شماره 1203 تهران" },
  { value: "10914", label: "دفتر اسناد رسمی شماره 1241 تهران" },
  { value: "10912", label: "دفتر اسناد رسمی شماره 1244 تهران" },
  { value: "10909", label: "دفتر اسناد رسمی شماره 1291 تهران" },
  { value: "11063", label: "دفتر اسناد رسمی شماره 13 تهران" },
  { value: "10945", label: "دفتر اسناد رسمی شماره 1352 تهران" },
  { value: "10928", label: "دفتر اسناد رسمی شماره 1379 تهران" },
  { value: "11064", label: "دفتر اسناد رسمی شماره 14 تهران" },
  { value: "10857", label: "دفتر اسناد رسمی شماره 1475 تهران" },
  { value: "11065", label: "دفتر اسناد رسمی شماره 15 تهران" },
  { value: "10749", label: "دفتر اسناد رسمی شماره 1504 تهران" },
  { value: "10699", label: "دفتر اسناد رسمی شماره 1560 تهران" },
  { value: "10722", label: "دفتر اسناد رسمی شماره 1585 تهران" },
  { value: "10855", label: "دفتر اسناد رسمی شماره 1614 تهران" },
  { value: "10760", label: "دفتر اسناد رسمی شماره 1625 تهران" },
  { value: "10959", label: "دفتر اسناد رسمی شماره 2 تهران" },
  { value: "10709", label: "دفتر اسناد رسمی شماره 247 تهران" },
  { value: "10708", label: "دفتر اسناد رسمی شماره 248 تهران" },
  { value: "10705", label: "دفتر اسناد رسمی شماره 257 تهران" },
  { value: "10711", label: "دفتر اسناد رسمی شماره 266 تهران" },
  { value: "10726", label: "دفتر اسناد رسمی شماره 277 تهران" },
  { value: "10725", label: "دفتر اسناد رسمی شماره 279 تهران" },
  { value: "10777", label: "دفتر اسناد رسمی شماره 295 تهران" },
  { value: "10872", label: "دفتر اسناد رسمی شماره 310 تهران" },
  { value: "10813", label: "دفتر اسناد رسمی شماره 348 تهران" },
  { value: "10779", label: "دفتر اسناد رسمی شماره 356 تهران" },
  { value: "10961", label: "دفتر اسناد رسمی شماره 4 تهران" },
  { value: "10594", label: "دفتر اسناد رسمی شماره 410 تهران" },
  { value: "10939", label: "دفتر اسناد رسمی شماره 506 تهران" },
  { value: "10899", label: "دفتر اسناد رسمی شماره 537 تهران" },
  { value: "10667", label: "دفتر اسناد رسمی شماره 557 تهران" },
  { value: "10696", label: "دفتر اسناد رسمی شماره 567 تهران" },
  { value: "10684", label: "دفتر اسناد رسمی شماره 600 تهران" },
  { value: "10871", label: "دفتر اسناد رسمی شماره 713 تهران" },
  { value: "10647", label: "دفتر اسناد رسمی شماره 863 تهران" },
];

const Index = () => {
  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="allUsersList"
          layout="vertical"
          initialValues={{}}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={8}>
              <Form.Item label="نام و نام خانوادگی" name="name">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نام کاربری" name="username">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="سمت" name="role">
                <Select placeholder="انتخاب کنید" allowClear>
                  {roleOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="وضعیت" name="status">
                <Select placeholder="انتخاب وضعیت" allowClear>
                  {statusOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item label="نام آژانس" name="agencyName">
                <Select placeholder="انتخاب آژانس" allowClear>
                  {agencyNameOptions.map((option) => (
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
      </Card>
    </div>
  );
};

export default Index;
