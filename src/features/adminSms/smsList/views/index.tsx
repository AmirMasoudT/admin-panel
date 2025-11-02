"use client";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Row, Select } from "antd";
import TextArea from "antd/es/input/TextArea";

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

const Index = () => {
  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="smsList"
          layout="vertical"
          initialValues={{ userType: "8", agencyStatus: "0" }}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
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
            <Col span={24}>
              <Form.Item label="عنوان پیامک" name="smsTitle">
                <TextArea />
              </Form.Item>
            </Col>
          </Row>
          <Button
            type="primary"
            size="large"
            icon={<SearchOutlined />}
            htmlType="submit"
          >
            جستجو
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default Index;
