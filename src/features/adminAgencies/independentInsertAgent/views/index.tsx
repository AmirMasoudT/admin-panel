"use client";
import Cities from "@/components/Cities/views";
import ImageUpload from "@/components/ImageUpload/ImageUpload";
import PageTitle from "@/components/PageTitle/PageTitle";
import Provinces from "@/components/Provinces/views";
import Regions from "@/components/Regions/views";
import { CheckOutlined, EditOutlined } from "@ant-design/icons";
import { Button, Card, Checkbox, Col, Form, Input, Row, Skeleton } from "antd";
import { checkNumberToInsertAgent } from "../helper/controller";
import { useIndependentInsertAgent } from "../hooks/useIndependentInsertAgent";
import { IIndependentInsertAgentProps } from "../interface";

const Index = ({ independentAgentId }: IIndependentInsertAgentProps) => {
  const {
    onAgentFormSubmit,
    setFileId,
    imageUploading,
    setImageUploading,
    loading,
    infoLoading,
    insertAgentForm,
    stateId,
    cityId,
    imageResponse,
  } = useIndependentInsertAgent(independentAgentId);
  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <PageTitle title="اطلاعات عمومی" />
        {independentAgentId && infoLoading ? (
          <Row gutter={[24, 48]} align="top" className="mb-6">
            <Col span={20}>
              <Row gutter={[24, 24]} align="middle">
                {[...Array(10)].map((e, i) => (
                  <Col span={8} key={i}>
                    <Skeleton.Input size="small" active className="mb-1" />
                    <Skeleton.Input block active />
                  </Col>
                ))}
              </Row>
            </Col>
            <Col span={4}>
              <Skeleton.Image active />
            </Col>
            <Col span={24}>
              <Skeleton active />
            </Col>
          </Row>
        ) : (
          <Form
            form={insertAgentForm}
            name="independentInsertAgent"
            layout="vertical"
            onFinish={onAgentFormSubmit}
            onFinishFailed={(errorInfo) => console.log(errorInfo)}
            autoComplete="off"
            validateTrigger={["onFinish"]}
          >
            <Row gutter={24} align="top" className="mb-6">
              <Col span={20}>
                <Row gutter={24} align="middle">
                  <Col span={8}>
                    <Form.Item
                      label="نام"
                      name="name"
                      rules={[{ required: true, message: "نام را وارد کنید" }]}
                    >
                      <Input />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item
                      label="نام خانوادگی"
                      name="familyName"
                      rules={[
                        {
                          required: true,
                          message: "نام خانوادگی را وارد کنید",
                        },
                      ]}
                    >
                      <Input />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item
                      label="تلفن همراه (نام کاربری)"
                      name="mobileNumber"
                      hasFeedback
                      validateFirst
                      validateTrigger={["onChange"]}
                      rules={
                        independentAgentId
                          ? []
                          : [
                              {
                                required: true,
                                message: "تلفن همراه را وارد کنید",
                              },
                              {
                                pattern: /^(09|۰۹)[\d\u06F0-\u06F9]{9}$/,
                                message: "تلفن همراه معتبر نمی‌باشد",
                              },
                              {
                                validator: async (_, value) => {
                                  try {
                                    const result =
                                      await checkNumberToInsertAgent(value);
                                    if (result?.isAllowed) {
                                      return Promise.resolve();
                                    } else {
                                      return Promise.reject(
                                        "شماره مجاز به ثبت نیست"
                                      );
                                    }
                                  } catch (error) {
                                    return Promise.reject(
                                      "خطا در بررسی شماره همراه"
                                    );
                                  }
                                },
                              },
                            ]
                      }
                    >
                      <Input disabled={!!independentAgentId} />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item
                      label="استان"
                      name="province"
                      rules={[
                        { required: true, message: "استان را انتخاب کنید" },
                      ]}
                    >
                      <Provinces />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item
                      label="شهر"
                      name="city"
                      rules={[
                        { required: true, message: "شهر را انتخاب کنید" },
                      ]}
                    >
                      <Cities stateId={stateId} />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item
                      label="محله"
                      name="region"
                      rules={[
                        { required: true, message: "محله را انتخاب کنید" },
                      ]}
                    >
                      <Regions cityId={cityId} />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item label="تلفن تماس" name="phoneNumber">
                      <Input />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item label="ایمیل" name="email">
                      <Input />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item label="نام مستعار" name="nickName">
                      <Input />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item label="کد ملی" name="nationalCode">
                      <Input />
                    </Form.Item>
                  </Col>
                  <Col span={24}>
                    <Form.Item label="آدرس" name="address">
                      <Input />
                    </Form.Item>
                  </Col>
                </Row>
              </Col>
              <Col span={4}>
                <Form.Item label="انتخاب تصویر" name="profileImage">
                  <ImageUpload
                    setFileId={setFileId}
                    setFileLoading={setImageUploading}
                    image={imageResponse}
                  />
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
                      غیر فعال <strong>(غیرفعال شدن کاربر بصورت موقت)</strong>
                    </Checkbox>
                  </Form.Item>
                  <Form.Item
                    name="isSpecial"
                    valuePropName="checked"
                    className="m-0"
                  >
                    <Checkbox>عضویت ویژه</Checkbox>
                  </Form.Item>
                </div>
              </Col>
            </Row>
            <div className="text-end">
              <Button
                loading={loading || imageUploading}
                disabled={imageUploading}
                type="primary"
                size="large"
                icon={independentAgentId ? <EditOutlined /> : <CheckOutlined />}
                htmlType="submit"
              >
                {independentAgentId ? "ویرایش اطلاعات" : "تایید و ثبت اطلاعات"}
              </Button>
            </div>
          </Form>
        )}
      </Card>
    </div>
  );
};

export default Index;
