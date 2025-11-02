"use client";
import PageTitle from "@/components/PageTitle/PageTitle";
import disableAfterEndDate from "@/utils/disableAfterEndDate";
import disableBeforeStartDate from "@/utils/disableBeforeStartDate";
import { CheckOutlined } from "@ant-design/icons";
import { Button, Card, Col, Divider, Flex, Form, Row } from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import TextArea from "antd/es/input/TextArea";
import { Dayjs } from "dayjs";
import { useState } from "react";

const Index = () => {
  const [fromDate, setFromDate] = useState<Dayjs | null>(null);
  const [toDate, setToDate] = useState<Dayjs | null>(null);
  const [seoInfo] = Form.useForm();
  const [siteMap] = Form.useForm();

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <PageTitle title="اطلاعات مربوط به SEO" />
        <Form
          name="seoInfo"
          form={seoInfo}
          layout="vertical"
          initialValues={{}}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={24}>
              <Form.Item label="توضیحات" name="seoDescription">
                <TextArea />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="کلیدواژه ها" name="seoTags">
                <TextArea />
              </Form.Item>
            </Col>
            <Col span={24} className="text-start">
              <Button
                type="primary"
                size="large"
                icon={<CheckOutlined />}
                htmlType="submit"
              >
                ویرایش اطلاعات
              </Button>
            </Col>
          </Row>
        </Form>

        <PageTitle title="اطلاعات مربوط به Sitemap" />
        <Flex gap={12}>
          <Button type="primary" size="large" icon={<CheckOutlined />}>
            به روز رسانی شهرهای اصلی
          </Button>
          <Button type="primary" size="large" icon={<CheckOutlined />}>
            به روز رسانی ثبت ملک
          </Button>
          <Button type="primary" size="large" icon={<CheckOutlined />}>
            به روز رسانی جستجوی شهرهای اصلی
          </Button>
        </Flex>
        <Divider />
        <Flex gap={12}>
          <Button type="primary" size="large" icon={<CheckOutlined />}>
            به روز رسانی جستجوی منطقه
          </Button>
          <Button type="primary" size="large" icon={<CheckOutlined />}>
            به روز رسانی جستجوی محله
          </Button>
        </Flex>
        <Divider />
        <Form
          name="siteMap"
          form={siteMap}
          layout="vertical"
          initialValues={{}}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="top" className="mb-6">
            <Col span={12}>
              <Form.Item label="از تاریخ" name="fromDate">
                <DatePicker
                  onChange={(date: Dayjs | null) => setFromDate(date)}
                  disabledDate={(currentDate: Dayjs) =>
                    disableAfterEndDate({ currentDate, toDate: toDate })
                  }
                  format="YYYY/MM/DD"
                  className="w-full"
                  placeholder="روز / ماه / سال"
                ></DatePicker>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="تا تاریخ" name="toDate">
                <DatePicker
                  onChange={(date: Dayjs | null) => setToDate(date)}
                  disabledDate={(currentDate: Dayjs) =>
                    disableBeforeStartDate({ currentDate, fromDate: fromDate })
                  }
                  format="YYYY/MM/DD"
                  className="w-full"
                  placeholder="روز / ماه / سال"
                ></DatePicker>
              </Form.Item>
            </Col>
          </Row>
          <Button
            type="primary"
            size="large"
            icon={<CheckOutlined />}
            htmlType="submit"
          >
            بروز رسانی جزئیات ملک
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default Index;
