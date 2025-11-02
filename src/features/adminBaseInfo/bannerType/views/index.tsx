"use client";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Card, Col, Flex, Form, Input, Radio, Row, Select } from "antd";
import { useState } from "react";

import ImageUpload from "@/components/ImageUpload/ImageUpload";
import PageTitle from "@/components/PageTitle/PageTitle";
import TextArea from "antd/es/input/TextArea";
const { Option } = Select;

type OptionType = { value: string; label: string };

const positionOptions: OptionType[] = [
  { value: "50", label: "نمایش در نیازمندیهای اپلیکیشن مجله" },
  { value: "41", label: "جایگاه سایر آگهی های ویژه" },
  { value: "40", label: "بنر صفحه اصلی شهرها جایگاه 4" },
  { value: "39", label: "بنر صفحه اصلی شهرها جایگاه 3" },
  { value: "38", label: "بنر صفحه اصلی شهرها جایگاه 2" },
  { value: "37", label: "بنر جزئیات ملک" },
  { value: "36", label: "بنر جزئیات ویدیوها" },
  { value: "35", label: "لیست ویدیوها" },
  { value: "33", label: "بنر صفحه اصلی پنل مشاوران مستقل" },
  { value: "32", label: "بنر ثبت سازنده" },
  { value: "31", label: "بنر مشخصات سازندگان" },
  { value: "23", label: "جایگاه میانی لیست جستجوی مطالب" },
  { value: "20", label: "بنر صفحه اخبار ملکی" },
  { value: "19", label: "بنر صفحه جالب و دیدنی" },
  { value: "18", label: "بنر صفحه جزئیات آگهی" },
  { value: "17", label: "بن�� صفحه شهرهای ساحلی" },
  { value: "16", label: "بنر صفحه سپردن ملک" },
  { value: "13", label: "بنر لیست آگهی ها" },
  { value: "6", label: "بنر لیست جستجو" },
  { value: "5", label: "بنر صفحه اصلی شهرها جایگاه 1" },
  { value: "2", label: "بنر جزئیات ملک" },
  { value: "1", label: "بنر صفحه اصلی" },
];

const bankNameOptions: OptionType[] = [
  { value: "1", label: "نامشخص" },
  { value: "2", label: "اقتصادنوین" },
  { value: "3", label: "رسالت" },
  { value: "4", label: "ملی" },
  { value: "5", label: "ملت" },
  { value: "8", label: "سپه" },
  { value: "9", label: "پاسارگاد" },
  { value: "10", label: "مسکن" },
  { value: "11", label: "پارسیان" },
];

interface BankFormValues {
  bankFormMode: "newBank" | "editBank";
  bankInfo: {
    bankName: string;
    bankNameInput: string;
  };
}

interface PositionFormValues {
  positionFormMode: "newPosition" | "editPosition";
  position: string;
}

type PositionFormMode = PositionFormValues["positionFormMode"];

type BankFormMode = BankFormValues["bankFormMode"];

const Index = () => {
  const [bankInfoForm] = Form.useForm();
  const [positionInfoForm] = Form.useForm();
  const [bankFormMode, setBankFormMode] = useState<BankFormMode>("newBank");
  const [positionFormMode, setPositionFormMode] =
    useState<PositionFormMode>("newPosition");

  const onBankValuesChange = (
    changedValues: Partial<BankFormValues>,
    allValues: BankFormValues
  ) => {
    const selectedBank = bankNameOptions.find(
      (bank) => bank.value === allValues.bankInfo.bankName
    );
    if (changedValues.bankFormMode) {
      setBankFormMode(changedValues.bankFormMode);

      if (changedValues.bankFormMode === "newBank") {
        bankInfoForm.setFieldValue(["bankInfo", "bankNameInput"], "");
      }
      if (changedValues.bankFormMode === "editBank") {
        bankInfoForm.setFieldValue(
          ["bankInfo", "bankNameInput"],
          selectedBank?.label || ""
        );
      }
    }
    if (bankFormMode === "editBank" && changedValues.bankInfo?.bankName) {
      bankInfoForm.setFieldValue(
        ["bankInfo", "bankNameInput"],
        selectedBank?.label || ""
      );
    }
  };

  const onPositionValuesChange = (
    changedValues: Partial<PositionFormValues>,
    allValues: PositionFormValues
  ) => {
    console.log(changedValues);
    const selectedPosition = positionOptions.find(
      (position) => position.value === allValues.position
    );
    if (changedValues.positionFormMode) {
      setPositionFormMode(changedValues.positionFormMode);

      if (changedValues.positionFormMode === "newPosition") {
        positionInfoForm.setFieldValue("positionTitle", "");
        positionInfoForm.setFieldValue("positionCode", "");
        positionInfoForm.setFieldValue("positionPrice", "");
        positionInfoForm.setFieldValue("positionDuration", "");
        positionInfoForm.setFieldValue("positionImage", []);
        positionInfoForm.setFieldValue("positionDescription", "");
      }
      if (changedValues.positionFormMode === "editPosition") {
        positionInfoForm.setFieldValue(
          "positionTitle",
          selectedPosition?.label || ""
        );
        positionInfoForm.setFieldValue("positionCode", "");
        positionInfoForm.setFieldValue("positionPrice", "");
        positionInfoForm.setFieldValue("positionDuration", "");
        positionInfoForm.setFieldValue("positionImage", []);
        positionInfoForm.setFieldValue("positionDescription", "");
      }
    }

    if (positionFormMode === "editPosition" && changedValues.position) {
      positionInfoForm.setFieldValue(
        "positionTitle",
        selectedPosition?.label || ""
      );
      positionInfoForm.setFieldValue("positionCode", "");
      positionInfoForm.setFieldValue("positionPrice", "");
      positionInfoForm.setFieldValue("positionDuration", "");
      positionInfoForm.setFieldValue("positionImage", []);
      positionInfoForm.setFieldValue("positionDescription", "");
    }
  };

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <PageTitle title="اطلاعات مربوط به بانک ها" />
        <Form
          name="bannerBankInfo"
          form={bankInfoForm}
          layout="vertical"
          initialValues={{
            bankFormMode: bankFormMode,
            bankInfo: {
              bankName: "1",
              bankNameInput: "",
            },
          }}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          onValuesChange={onBankValuesChange}
          autoComplete="off"
        >
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={24}>
              <Form.Item name="bankFormMode">
                <Radio.Group value={bankFormMode}>
                  <Radio.Button value="newBank">بانک جدید</Radio.Button>
                  <Radio.Button value="editBank">ویرایش بانک</Radio.Button>
                </Radio.Group>
              </Form.Item>
            </Col>
            <Col span={16}>
              <Form.Item>
                <Flex gap={24}>
                  <Form.Item noStyle name={["bankInfo", "bankName"]}>
                    <Select disabled={bankFormMode === "newBank"}>
                      {bankNameOptions.map((option) => (
                        <Option key={option.value} value={option.value}>
                          {option.label}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>

                  <Form.Item noStyle name={["bankInfo", "bankNameInput"]}>
                    <Input placeholder="نام بانک" />
                  </Form.Item>
                </Flex>
              </Form.Item>
            </Col>
            <Col span={24} className="text-start">
              <Button
                type="primary"
                size="large"
                icon={
                  bankFormMode === "newBank" ? (
                    <PlusOutlined />
                  ) : (
                    <EditOutlined />
                  )
                }
                htmlType="submit"
              >
                {bankFormMode === "newBank"
                  ? "افزودن اطلاعات"
                  : "ویرایش اطلاعات"}
              </Button>
            </Col>
          </Row>
        </Form>

        <PageTitle title="اطلاعات مربوط به جایگاه آگهی" />
        <Form
          name="positionInfo"
          form={positionInfoForm}
          layout="vertical"
          initialValues={{
            positionFormMode: positionFormMode,
            position: "50",
          }}
          onValuesChange={onPositionValuesChange}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <Row gutter={24} align="top" className="mb-6">
            <Col span={24}>
              <Form.Item name="positionFormMode">
                <Radio.Group value={positionFormMode}>
                  <Radio.Button value="newPosition">جایگاه جدید</Radio.Button>
                  <Radio.Button value="editPosition">
                    ویرایش جایگاه
                  </Radio.Button>
                </Radio.Group>
              </Form.Item>
            </Col>
            <Col span={20}>
              <Row gutter={24} align="middle">
                <Col span={8}>
                  <Form.Item name="position">
                    <Select disabled={positionFormMode === "newPosition"}>
                      {positionOptions.map((option) => (
                        <Option key={option.value} value={option.value}>
                          {option.label}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item name="positionTitle">
                    <Input placeholder="عنوان" />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item name="positionCode">
                    <Input placeholder="کد جایگاه" />
                  </Form.Item>
                </Col>

                <Col span={8}>
                  <Form.Item name="positionPrice">
                    <Input placeholder="قیمت" />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item name="positionDuration">
                    <Input placeholder="مدت زمان" />
                  </Form.Item>
                </Col>
              </Row>
            </Col>

            <Col span={4} className="min-h-[128px] -translate-y-8">
              <Form.Item
                className="mb-0"
                valuePropName="fileList"
                label="تصویر جایگاه"
                name="positionImage"
              >
                <ImageUpload  onChange={() => []} />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item name="positionDescription">
                <TextArea placeholder="توضیحات تکمیلی" />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Button
                type="primary"
                size="large"
                icon={
                  positionFormMode === "newPosition" ? (
                    <PlusOutlined />
                  ) : (
                    <EditOutlined />
                  )
                }
                htmlType="submit"
              >
                {positionFormMode === "newPosition"
                  ? "افزودن اطلاعات"
                  : "ویرایش اطلاعات"}
              </Button>
            </Col>
          </Row>
        </Form>

        <PageTitle title="مشاهده جایگاه آگهی ها" />
      </Card>
    </div>
  );
};

export default Index;
