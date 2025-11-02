"use client";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Row, Select } from "antd";

const { Option } = Select;

type OptionType = { value: string; label: string };

const jobTitleOptions: OptionType[] = [{ value: "0", label: "همه موارد" }];

const resumeStatusOptions: OptionType[] = [
  { value: "0", label: "همه موارد" },
  { value: "2", label: "خوانده نشده" },
  { value: "1", label: "خوانده شده" },
];

const Index = () => {
  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="resumeList"
          layout="vertical"
          initialValues={{}}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={8}>
              <Form.Item label="کد رهگیری" name="followUpCode">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نام ارسال کننده" name="senderName">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="تلفن" name="phone">
                <Input />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item label="عنوان آگهی" name="jobTitle">
                <Select placeholder="انتخاب کنید" allowClear>
                  {jobTitleOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="وضعیت رزومه" name="resumeStatus">
                <Select placeholder="انتخاب کنید" allowClear>
                  {resumeStatusOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={8} className="text-end">
              <Button
                type="primary"
                size="large"
                icon={<SearchOutlined />}
                htmlType="submit"
              >
                جستجو
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

export default Index;
