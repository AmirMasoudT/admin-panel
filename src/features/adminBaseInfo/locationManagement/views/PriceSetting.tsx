"use client";
import { PlusOutlined } from "@ant-design/icons";
import { Button, Col, Form, Input, Row, Select } from "antd";
import { useState } from "react";

import DnDTags from "@/components/DnDTags/views/DnDTags";
import PageTitle from "@/components/PageTitle/PageTitle";
const { Option } = Select;

type OptionType = { value: string; label: string };

const provinceOptions: OptionType[] = [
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

const PriceSetting = () => {
  const [items, setItems] = useState<OptionType[]>(provinceOptions);

  return (
    <>
      <PageTitle title="تنظیم قیمت" />
      <Form
        name="priceSetting"
        layout="vertical"
        initialValues={{}}
        onFinish={(values) => console.log(values)}
        onFinishFailed={(errorInfo) => console.log(errorInfo)}
        autoComplete="off"
      >
        <Row gutter={24} align="middle" className="mb-6">
          <Col span={6}>
            <Form.Item label="استان" name="provinceSetting">
              <Select placeholder="استان">
                {provinceOptions.map((option) => (
                  <Option key={option.value} value={option.value}>
                    {option.label}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="شهر" name="citySetting">
              <Select placeholder="شهر"></Select>
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="منطقه شهرداری" name="areaSetting">
              <Select placeholder="منطقه شهرداری"></Select>
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="محله" name="regionSetting">
              <Select placeholder="محله"></Select>
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="قیمت آگهی در محله" name="priceSetting">
              <Input placeholder="ریال" />
            </Form.Item>
          </Col>
          <Col span={18} className="text-end">
            <Button
              type="primary"
              size="large"
              icon={<PlusOutlined />}
              htmlType="submit"
            >
              ثبت قیمت
            </Button>
          </Col>
        </Row>
      </Form>
      {/* <DnDTags
        itemArray={items}
        setItemArray={setItems}
        closeHandler={() => {}}
        buttonText="ذخیره جابجایی شهرها"
      /> */}
    </>
  );
};

export default PriceSetting;
