"use client";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Card, Col, Flex, Form, Input, Radio, Row, Select } from "antd";
import { useState } from "react";

import PageTitle from "@/components/PageTitle/PageTitle";
const { Option } = Select;

type OptionType = { value: string; label: string };

const settingOptions: OptionType[] = [
  { value: "529", label: "تنظیمات تهران" },
  { value: "530", label: "تنظیمات شهرستان" },
  { value: "531", label: "تنظیمات پیش فرض" },
];

interface CitiesSettingValues {
  citiesSettingFormMode: "newSetting" | "editSetting";
  citiesSetting: string;
}

type CitiesSettingFormMode = CitiesSettingValues["citiesSettingFormMode"];

const Index = () => {
  const [citiesSettingForm] = Form.useForm();
  const [citiesSettingFormMode, setCitiesSettingFormMode] =
    useState<CitiesSettingFormMode>("newSetting");

  const onCitiesSettingValuesChange = (
    changedValues: Partial<CitiesSettingValues>,
    allValues: CitiesSettingValues
  ) => {
    const selectedSetting = settingOptions.find(
      (setting) => setting.value === allValues.citiesSetting
    );
    if (changedValues.citiesSettingFormMode) {
      setCitiesSettingFormMode(changedValues.citiesSettingFormMode);

      if (changedValues.citiesSettingFormMode === "newSetting") {
        citiesSettingForm.setFieldValue("citiesSettingInput", "");
      }
      if (changedValues.citiesSettingFormMode === "editSetting") {
        citiesSettingForm.setFieldValue(
          "citiesSettingInput",
          selectedSetting?.label || ""
        );
      }
    }
    if (
      citiesSettingFormMode === "editSetting" &&
      changedValues.citiesSetting
    ) {
      citiesSettingForm.setFieldValue(
        "citiesSettingInput",
        selectedSetting?.label || ""
      );
    }
  };

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <PageTitle title="اطلاعات مربوط به تنظیمات" />
        <Form
          name="citiesSetting"
          form={citiesSettingForm}
          layout="vertical"
          initialValues={{
            citiesSettingFormMode: citiesSettingFormMode,
            citiesSetting: "529",
            citiesSettingInput: "",
          }}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          onValuesChange={onCitiesSettingValuesChange}
          autoComplete="off"
        >
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={24}>
              <Form.Item name="citiesSettingFormMode">
                <Radio.Group value={citiesSettingFormMode}>
                  <Radio.Button value="newSetting">تنظیمات جدید</Radio.Button>
                  <Radio.Button value="editSetting">
                    ویرایش تنظیمات
                  </Radio.Button>
                </Radio.Group>
              </Form.Item>
            </Col>
            <Col span={16}>
              <Form.Item className="mb-0">
                <Flex gap={24}>
                  <Form.Item noStyle name="citiesSetting">
                    <Select disabled={citiesSettingFormMode === "newSetting"}>
                      {settingOptions.map((option) => (
                        <Option key={option.value} value={option.value}>
                          {option.label}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>

                  <Form.Item noStyle name="citiesSettingInput">
                    <Input />
                  </Form.Item>
                </Flex>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Button
                type="primary"
                size="large"
                icon={
                  citiesSettingFormMode === "newSetting" ? (
                    <PlusOutlined />
                  ) : (
                    <EditOutlined />
                  )
                }
                htmlType="submit"
              >
                {citiesSettingFormMode === "newSetting"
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
