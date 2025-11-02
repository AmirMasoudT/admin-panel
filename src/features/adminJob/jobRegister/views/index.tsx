"use client";
import { CheckOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Checkbox,
  Col,
  Form,
  Input,
  InputNumber,
  Row,
  Select,
} from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";

import TextEditor from "@/components/TextEditor/TextEditor";

const { Option } = Select;

type OptionType = { value: string; label: string };
const jobTypeOptions: OptionType[] = [
  { value: "1", label: "توسعه نرم افزار و برنامه نویسی" },
  { value: "7", label: "سایر مشاغل" },
  { value: "6", label: "مشاور ملکی - امور معاملاتی" },
  { value: "2", label: "شبکه، سخت افزار و امنیت" },
  { value: "3", label: "دیجتال مارکتینگ و سئو" },
  { value: "4", label: "تولید محتوا و شبکه های اجتماعی" },
  { value: "5", label: "مارکتینگ، بازاریابی و فروش" },
];

interface JobRegisterValues {
  requiredCount: number;
}

const Index = () => {
  const [jobRegister] = Form.useForm();
  const onValueChange = (changedValues: Partial<JobRegisterValues>) => {
    if (changedValues.requiredCount && isNaN(changedValues.requiredCount)) {
      jobRegister.setFieldValue("requiredCount", "");
    }
  };

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="jobRegister"
          form={jobRegister}
          layout="vertical"
          initialValues={{}}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
          onValuesChange={onValueChange}
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={8}>
              <Form.Item
                label="گروه مطلب"
                name="jobType"
                rules={[{ required: true, message: "گروه مطلب را وارد کنید" }]}
              >
                <Select placeholder="انتخاب کنید">
                  {jobTypeOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="نفرات مورد نیاز"
                name="requiredCount"
                rules={[
                  { required: true, message: "نفرات مورد نیاز را وارد کنید" },
                ]}
              >
                <InputNumber className="w-full" maxLength={3} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="تاریخ انقضاء"
                name="expirationDate"
                rules={[
                  { required: true, message: "تاریخ انقضاء را وارد کنید" },
                ]}
              >
                <DatePicker
                  format="YYYY/MM/DD"
                  className="w-full"
                  placeholder="روز / ماه / سال"
                ></DatePicker>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="ایمیل"
                name="email"
                rules={[{ required: true, message: "ایمیل را وارد کنید" }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={16}>
              <Form.Item
                label="عنوان شغل"
                name="jobTitle"
                rules={[{ required: true, message: "عنوان شغل را وارد کنید" }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                label="متن آگهی"
                name="bannerText"
                rules={[{ required: true, message: "متن آگهی را وارد کنید" }]}
              >
                <TextEditor />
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
                    غیر فعال <strong>(عدم نمایش آگهی بر روی سایت)</strong>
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
                ثبت
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

export default Index;
