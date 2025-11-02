"use client";
import PageTitle from "@/components/PageTitle/PageTitle";
import { CheckOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Row } from "antd";

const Index = () => {
  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <PageTitle title="سهمیه مشاور‍" />
        <Form
          name="userQuota"
          layout="vertical"
          initialValues={{}}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={8}>
              <Form.Item label="نام کاربری/موبایل مشاور" name="userName">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8} className="text-start">
              <Button
                type="primary"
                size="large"
                icon={<CheckOutlined />}
                htmlType="submit"
              >
                نمایش
              </Button>
            </Col>
            <Col span={24}>
              <strong style={{ color: "red" }}>توجه: </strong>لطفا موبایل مشاور
              را در قسمت نام کاربری وارد کنید سپس اطلاعات نمایش داده شده را چک
              کرده و <strong style={{ color: "red" }}>در صورت صحیح بودن</strong>{" "}
              اقدام به فشردن دکمه ثبت سهمیه نمایید
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

export default Index;
