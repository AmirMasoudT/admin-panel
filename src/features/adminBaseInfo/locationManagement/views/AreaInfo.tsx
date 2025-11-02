"use client";
import DnDTags from "@/components/DnDTags/views/DnDTags";
import ImageUpload from "@/components/ImageUpload/ImageUpload";
import PageTitle from "@/components/PageTitle/PageTitle";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Col, Form, Input, Radio, Row, Select } from "antd";
import TextArea from "antd/es/input/TextArea";
import { useState } from "react";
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

interface AreaSettingValues {
  provinceSetting: string;
  areaSettingFormMode: "newArea" | "editArea" | "addToList";
}

type AreaFormMode = AreaSettingValues["areaSettingFormMode"];

const AreaInfo = () => {
  const [areaSettingForm] = Form.useForm();
  const [areaSettingFormMode, setAreaSettingFormMode] =
    useState<AreaFormMode>("newArea");

  const [items, setItems] = useState<OptionType[]>(provinceOptions);

  const onAreaSettingValuesChange = (
    changedValues: Partial<AreaSettingValues>,
    allValues: AreaSettingValues
  ) => {
    const selectedArea = provinceOptions.find(
      (province) => province.value === allValues.provinceSetting
    );
    if (changedValues.areaSettingFormMode) {
      setAreaSettingFormMode(changedValues.areaSettingFormMode);

      if (changedValues.areaSettingFormMode === "newArea") {
        areaSettingForm.setFieldValue("provinceSettingInput", "");
      }
      if (changedValues.areaSettingFormMode === "editArea") {
        areaSettingForm.setFieldValue(
          "provinceSettingInput",
          selectedArea?.label || ""
        );
      }
    }
    if (areaSettingFormMode === "editArea" && changedValues.provinceSetting) {
      areaSettingForm.setFieldValue(
        "provinceSettingInput",
        selectedArea?.label || ""
      );
    }
  };

  return (
    <>
      <PageTitle title="اطلاعات مربوط به مناطق شهرداری" />
      <Form
        name="areaSetting"
        form={areaSettingForm}
        layout="vertical"
        initialValues={{
          areaSettingFormMode: areaSettingFormMode,
        }}
        onFinish={(values) => console.log(values)}
        onFinishFailed={(errorInfo) => console.log(errorInfo)}
        onValuesChange={onAreaSettingValuesChange}
        autoComplete="off"
      >
        <Row gutter={24} align="top" className="mb-6">
          <Col span={24}>
            <Form.Item name="areaSettingFormMode">
              <Radio.Group value={areaSettingFormMode}>
                <Radio.Button value="newArea">منطقه جدید</Radio.Button>
                <Radio.Button value="editArea">ویرایش منطقه</Radio.Button>
                <Radio.Button value="addToList">افزودن به لیست</Radio.Button>
              </Radio.Group>
            </Form.Item>
          </Col>
          <Col span={3}>
            <Form.Item
              className="mb-0"
              valuePropName="fileList"
              name="areaImage"
            >
              <ImageUpload
                disabled={areaSettingFormMode === "addToList"}
                onChange={() => []}
              />
            </Form.Item>
          </Col>
          <Col span={21}>
            <Row gutter={24}>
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
                <Form.Item label="منطقه شهرداری" name="areaInfoSetting">
                  <Select
                    disabled={areaSettingFormMode === "newArea"}
                    placeholder="منطقه شهرداری"
                  ></Select>
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item label="تنظیمات" name="areaSetting">
                  <Select
                    disabled={areaSettingFormMode === "addToList"}
                    placeholder="تنظیمات"
                  ></Select>
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item label="عنوان URL" name="provinceURLInput">
                  <Input
                    disabled={areaSettingFormMode === "addToList"}
                    placeholder="عنوان URL"
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item label="عنوان منطقه" name="areaSettingInput">
                  <Input
                    disabled={areaSettingFormMode === "addToList"}
                    placeholder="عنوان منطقه"
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item label="طول جغرافیایی" name="longitudeSettingInput">
                  <Input />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item label="عرض جغرافیایی" name="lititudeSettingInput">
                  <Input />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item
                  label="توضیح منطقه"
                  name="areaSettingDescriptionInput"
                >
                  <TextArea
                    disabled={areaSettingFormMode === "addToList"}
                    placeholder="توضیح منطقه"
                  />
                </Form.Item>
              </Col>
            </Row>
          </Col>
          <Col span={24} className="text-end">
            <Button
              type="primary"
              size="large"
              icon={
                areaSettingFormMode === "editArea" ? (
                  <EditOutlined />
                ) : (
                  <PlusOutlined />
                )
              }
              htmlType="submit"
            >
              {areaSettingFormMode === "newArea"
                ? "افزودن اطلاعات"
                : areaSettingFormMode === "editArea"
                ? "ویرایش اطلاعات"
                : areaSettingFormMode === "addToList"
                ? "افزودن شهر به لیست"
                : ""}
            </Button>
          </Col>
        </Row>
      </Form>
      {/* <DnDTags
        itemArray={items}
        setItemArray={setItems}
        closeHandler={() => {}}
        buttonText="ذخیره جابجایی مناطق"
      /> */}
    </>
  );
};

export default AreaInfo;
