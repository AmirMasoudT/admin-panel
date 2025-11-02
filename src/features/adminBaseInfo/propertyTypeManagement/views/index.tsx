"use client";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Radio, Row, Select } from "antd";
import { useState } from "react";

import PageTitle from "@/components/PageTitle/PageTitle";
const { Option } = Select;

type OptionType = { value: string; label: string };

const propertyPatternOptions: OptionType[] = [
  { value: "534", label: "الگوی آپارتمان" },
  { value: "537", label: "الگوی باغ" },
  { value: "536", label: "الگوی زمین" },
  { value: "574", label: "الگوی صنعتی و زراعی" },
  { value: "543", label: "الگوی کارخانه-کارگاه" },
  { value: "539", label: "الگوی مجتمع" },
  { value: "538", label: "الگوی مغازه" },
  { value: "535", label: "الگوی ویلا" },
  { value: "542", label: "الگوی ویلا " },
  { value: "544", label: "الگوی ویلا کلنگی" },
];

const propertyTypeOptions: OptionType[] = [
  { value: "11", label: "آپارتمان" },
  { value: "22", label: "آپارتمان اداری" },
  { value: "20", label: "آپارتمان موقعیت اداری" },
  { value: "21", label: "املاک صنعتی، زراعی و ..." },
  { value: "13", label: "تجاری ، مغازه" },
  { value: "12", label: "خانه - ویلا" },
  { value: "17", label: "خانه ، ویلا ، کلنگی" },
  { value: "14", label: "زمین" },
  { value: "19", label: "مجتمع آپارتمانی ، مستغلات" },
  { value: "691", label: "مشارکت درساخت" },
];

interface PropertyTypeValues {
  propertyType: string;
  propertyTypeFormMode: "newPropertyInfo" | "editPropertyInfo";
}

type PropertyTypeFormMode = PropertyTypeValues["propertyTypeFormMode"];

const Index = () => {
  const [propertyTypeInfoForm] = Form.useForm();
  const [propertyTypeFormMode, setPropertyTypeFormMode] =
    useState<PropertyTypeFormMode>("newPropertyInfo");

  const onPropertyTypeValuesChange = (
    changedValues: Partial<PropertyTypeValues>,
    allValues: PropertyTypeValues
  ) => {
    const selectedPropertyType = propertyTypeOptions.find(
      (propertyType) => propertyType.value === allValues.propertyType
    );
    if (changedValues.propertyTypeFormMode) {
      setPropertyTypeFormMode(changedValues.propertyTypeFormMode);

      if (changedValues.propertyTypeFormMode === "newPropertyInfo") {
        propertyTypeInfoForm.setFieldValue("propertyTypeInput", "");
      }
      if (changedValues.propertyTypeFormMode === "editPropertyInfo") {
        propertyTypeInfoForm.setFieldValue(
          "propertyTypeInput",
          selectedPropertyType?.label || ""
        );
      }
    }
    if (
      propertyTypeFormMode === "editPropertyInfo" &&
      changedValues.propertyType
    ) {
      propertyTypeInfoForm.setFieldValue(
        "propertyTypeInput",
        selectedPropertyType?.label || ""
      );
    }
  };

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <PageTitle title="مدیریت نوع ملک ها بر اساس الگو" />
        <Form
          name="propertyTypeManagement"
          form={propertyTypeInfoForm}
          layout="vertical"
          initialValues={{
            propertyTypeFormMode: propertyTypeFormMode,
            propertyType: "11",
            propertyPattern: "534",
          }}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          onValuesChange={onPropertyTypeValuesChange}
          autoComplete="off"
        >
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={24}>
              <Form.Item name="propertyTypeFormMode">
                <Radio.Group value={propertyTypeFormMode}>
                  <Radio.Button value="newPropertyInfo">
                    اطلاعات جدید
                  </Radio.Button>
                  <Radio.Button value="editPropertyInfo">
                    ویرایش اطلاعات
                  </Radio.Button>
                </Radio.Group>
              </Form.Item>
            </Col>
            <Col
              span={8}
              style={{
                display:
                  propertyTypeFormMode === "editPropertyInfo"
                    ? "block"
                    : "none",
              }}
            >
              <Form.Item name={"propertyType"}>
                <Select>
                  {propertyTypeOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item name={"propertyPattern"}>
                <Select>
                  {propertyPatternOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item name={"propertyTypeInput"}>
                <Input placeholder="نوع ملک جدید" />
              </Form.Item>
            </Col>

            <Col span={24} className="text-start">
              <Button
                type="primary"
                size="large"
                icon={
                  propertyTypeFormMode === "newPropertyInfo" ? (
                    <PlusOutlined />
                  ) : (
                    <EditOutlined />
                  )
                }
                htmlType="submit"
              >
                {propertyTypeFormMode === "newPropertyInfo"
                  ? "افزودن اطلاعات"
                  : "ویرایش اطلاعات"}
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

export default Index;
