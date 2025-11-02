"use client";
import { PlusOutlined, PrinterFilled } from "@ant-design/icons";
import { Button, Col, Form, Row, Select, Tooltip } from "antd";
import { useState } from "react";

import Cities from "@/components/Cities/views";
import PageTitle from "@/components/PageTitle/PageTitle";
import Provinces from "@/components/Provinces/views";
import { useCoastalCities } from "../hooks/useCoastalCities";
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

const CoastalCities = () => {
  const [items, setItems] = useState<OptionType[]>(provinceOptions);
  const { stateId, coastalCities, onCoastalCitiesValuesChange, postLoading } =
    useCoastalCities();
  return (
    <>
      <Row gutter={24} align="middle" className="mt-2">
        <Col span={23}>
          <PageTitle title="شهرهای ساحلی دریای خزر" />
        </Col>
        <Col span={1}>
          <Tooltip placement="right" title="چاپ شهرهای ساحلی دریای خزر">
            <Button type="primary" size="large" icon={<PrinterFilled />} />
          </Tooltip>
        </Col>
      </Row>
      <Form
        form={coastalCities}
        name="coastalCities"
        layout="vertical"
        initialValues={{}}
        onFinish={(values) => console.log(values)}
        onFinishFailed={(errorInfo) => console.log(errorInfo)}
        onValuesChange={onCoastalCitiesValuesChange}
        autoComplete="off"
      >
        <Row gutter={24} align="middle" className="mb-6">
          <Col span={6}>
            <Form.Item label="استان" name="provinceSetting">
              <Provinces postLoading={postLoading} />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="شهر" name="citySetting">
              <Cities stateId={stateId} />
            </Form.Item>
          </Col>
          <Col span={12} className="text-end">
            <Button
              type="primary"
              size="large"
              icon={<PlusOutlined />}
              htmlType="submit"
            >
              افزودن شهر به لیست
            </Button>
          </Col>
        </Row>
      </Form>
      {/* <DnDTags
        itemArray={items}
        setItemArray={setItems}
        buttonText="ذخیره جابجایی شهرها"
      /> */}
    </>
  );
};

export default CoastalCities;
