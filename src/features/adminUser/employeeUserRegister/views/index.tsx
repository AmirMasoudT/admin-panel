"use client";
import PageTitle from "@/components/PageTitle/PageTitle";
import { CheckOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Row } from "antd";

const Index = () => {
  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <PageTitle title="اطلاعات عمومی" />
        <Form
          name="employeeUserRegister"
          layout="vertical"
          initialValues={{}}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={8}>
              <Form.Item
                label="تلفن همراه"
                name="phone"
                rules={[{ required: true, message: "تلفن همراه را وارد کنید" }]}
              >
                <Input />
              </Form.Item>
            </Col>

            <Col>
              <Button
                type="primary"
                size="large"
                icon={<CheckOutlined />}
                htmlType="submit"
              >
                بررسی کاربر
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

export default Index;
