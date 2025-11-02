"use client";
import { CheckOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Checkbox,
  Col,
  Form,
  Input,
  Row,
  Select,
  Space,
} from "antd";
import { JalaliLocaleListener } from "antd-jalali";

import ImageUpload from "@/components/ImageUpload/ImageUpload";
import TextEditor from "@/components/TextEditor/TextEditor";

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

const contentCategoryOptions: OptionType[] = [
  { value: "1", label: "سینما" },
  { value: "2", label: "پارک" },
  { value: "3", label: "فروشگاه بزرگ" },
  { value: "4", label: "رستوران" },
  { value: "5", label: "سرای محله" },
  { value: "6", label: "مراکز پلیس و آتش نشانی" },
  { value: "7", label: "میادین میوه و تره بار" },
  { value: "8", label: "مراکز  ورزشی" },
  { value: "9", label: "کتابخانه" },
  { value: "10", label: "مراکز خرید" },
  { value: "11", label: "موزه" },
  { value: "12", label: "فرهنگسرا" },
  { value: "13", label: "پارک ها و مراکز تفریحی" },
  { value: "14", label: "ایستگاه مترو - اتوبوس" },
  { value: "15", label: "مراکز درمانی - بیمارستان" },
  { value: "16", label: "دانشگاه ها - مدارس" },
  { value: "17", label: "محدودیت ترافیکی" },
];

const Index = () => {
  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="facilityRegister"
          layout="vertical"
          initialValues={{}}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={6}>
              <Form.Item
                label="گروه مطلب"
                name="contentCategory"
                rules={[
                  { required: true, message: "گروه مطلب را انتخاب کنید" },
                ]}
              >
                <Select placeholder="انتخاب کنید">
                  {contentCategoryOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label="استان"
                name="province"
                rules={[{ required: true, message: "استان را انتخاب کنید" }]}
              >
                <Select placeholder="انتخاب استان">
                  {provinceOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label="شهر"
                name="city"
                rules={[{ required: true, message: "شهر را انتخاب کنید" }]}
              >
                <Select placeholder="انتخاب شهر"></Select>
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item
                label="عنوان"
                name="title"
                rules={[{ required: true, message: "عنوان را وارد کنید" }]}
              >
                <Input />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item
                label="متن"
                name="text"
                rules={[{ required: true, message: "متن را وارد کنید" }]}
              >
                <TextEditor />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                valuePropName="fileList"
                label="تصویر مطلب"
                name="image"
              >
                <ImageUpload onChange={() => []} />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item
                label="آدرس"
                name="address"
                rules={[{ required: true, message: "آدرس را وارد کنید" }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="تلفن" name="phone">
                <Input />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="مختصات جغرافیایی نقشه">
                <Space.Compact block>
                  <Form.Item
                    className="w-1/2"
                    name={["mapCoordinates", "mapLatitude"]}
                  >
                    <Input placeholder="عرض جغرافیایی" />
                  </Form.Item>
                  <Form.Item
                    className="w-1/2"
                    name={["mapCoordinates", "mapLongitude"]}
                  >
                    <Input placeholder="طول جغرافیایی" />
                  </Form.Item>
                </Space.Compact>
              </Form.Item>
            </Col>
            <Col span={24}>
              <div className="flex flex-col gap-2 bg-[var(--primary-delta-10)] border border-[var(--primary-delta-50)] rounded-lg p-4">
                <Form.Item
                  name="isInactive"
                  valuePropName="checked"
                  className="m-0"
                >
                  <Checkbox>
                    غیر فعال <strong>(عدم نمایش مطلب بر روی سایت)</strong>
                  </Checkbox>
                </Form.Item>
              </div>
            </Col>

            <Col span={24} className="text-end translate-y-2">
              <Button
                type="primary"
                size="large"
                icon={<CheckOutlined />}
                htmlType="submit"
              >
                ثبت مطلب
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

export default Index;
