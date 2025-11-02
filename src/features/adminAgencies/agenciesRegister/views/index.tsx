"use client";
import { IOptions } from "@/components/AdminRoles/interface";
import Cities from "@/components/Cities/views";
import ErrorAlert from "@/components/ErrorAlert";
import ImageUpload from "@/components/ImageUpload/ImageUpload";
import PageTitle from "@/components/PageTitle/PageTitle";
import Provinces from "@/components/Provinces/views";
import Regions from "@/components/Regions/views";
import { EditOutlined, CheckOutlined } from "@ant-design/icons";
import { Button, Card, Checkbox, Col, Form, Input, Row, Select } from "antd";
import TextArea from "antd/es/input/TextArea";
import { useAgenciesRegister } from "../hooks/useAgenciesRegister";
import AgencyAdminList from "@/components/AgencyAdminList/views";
import { jalaliDayJsConverter } from "@/utils/dateConverter";
import { JalaliLocaleListener } from "antd-jalali";
import { AgencyType } from "@/components/AgencyType";
const { Option } = Select;

interface IProps {
  id?: number;
}

const Index = ({ id }: IProps) => {
  const {
    submitHandler,
    form,
    stateId,
    setFileId,
    setFileLoading,
    fileLoading,
    licenseIdLoading,
    setLicenseId,
    setLicenseIdLoading,
    cityId,
    errorsList,
    registerLoading,
    baseTypeLoading,
    baseTypes,
    imageResponse,
    licenseImageResponse,
    editLoading,
    times,
  } = useAgenciesRegister(id ?? 0);

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <JalaliLocaleListener />
        <PageTitle title="اطلاعات عمومی" />
        {errorsList.length > 0 ? (
          <ErrorAlert
            errorsList={errorsList}
            title={"خطا در ثبت آژانس"}
            showIcon={true}
            type="error"
          />
        ) : null}
        <Form
          form={form}
          name="positionInfo"
          layout="vertical"
          initialValues={{}}
          onFinish={submitHandler}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
          validateTrigger={["onFinish"]}
        >
          <Row gutter={24} align="top" className="mb-6">
            <Col span={20}>
              <Row gutter={24} align="middle">
                <Col span={8}>
                  <Form.Item
                    label="نام آژانس"
                    name="agencyName"
                    rules={[
                      { required: true, message: "نام آژانس را وارد کنید" },
                      {
                        pattern: /^[\u0600-\u06FF\u06F0-\u06F9\d\s]+$/,
                        message: "فقط از حروف فارسی استفاده کنید",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="شماره پروانه آژانس"
                    name="agencyLicenseNumber"
                    rules={[
                      {
                        required: true,
                        message: "شماره پروانه آژانس را وارد کنید",
                      },
                      {
                        pattern: /^[0-9\u06F0-\u06F9]+$/,
                        message: "شماره پروانه آژانس فقط شامل اعداد است",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>

                <Col span={8}>
                  <Form.Item
                    label="تلفن تماس ثابت اصلی"
                    name="phone"
                    rules={[
                      {
                        required: true,
                        message: "تلفن تماس ثابت اصلی را وارد کنید",
                      },
                      {
                        pattern: /^(?:[0-9\u06F0-\u06F9]){11}$/,
                        message: "تلفن تماس ثابت معتبر نمیباشد",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="تلفن تماس ثابت 2"
                    name="phone2"
                    rules={[
                      {
                        pattern: /^(?:[0-9\u06F0-\u06F9]){11}$/,
                        message: "تلفن تماس ثابت معتبر نمیباشد",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="تلفن تماس ثابت 3"
                    name="phone3"
                    rules={[
                      {
                        pattern: /^(?:[0-9\u06F0-\u06F9]){11}$/,
                        message: "تلفن تماس ثابت معتبر نمیباشد",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
            <Col span={4} className="min-h-[128px]">
              <Form.Item
                className="mb-0"
                valuePropName="fileList"
                label="تصویر لوگو آژانس"
                name="agencyLogoImage"
              >
                <ImageUpload
                  setFileId={setFileId}
                  setFileLoading={setFileLoading}
                  image={imageResponse}
                />
              </Form.Item>
            </Col>
            <Col span={20}>
              <Row gutter={24} align="middle">
                <Col span={8}>
                  <Form.Item
                    label="نام صاحب جواز"
                    name="licenseOwnerName"
                    rules={[
                      {
                        required: true,
                        message: "نام صاحب جواز را وارد کنید",
                      },
                      {
                        pattern: /^[\u0600-\u06FF\s]+$/,
                        message: "نام صاحب جواز معتبر نمیباشد",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="نام‌خانوادگی صاحب جواز"
                    name="licenseOwnerFamily"
                    rules={[
                      {
                        required: true,
                        message: "نام‌خانوادگی صاحب جواز را وارد کنید",
                      },
                      {
                        pattern: /^[\u0600-\u06FF\s]+$/,
                        message: "نام‌خانوادگی صاحب جواز معتبر نمیباشد",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="تلفن همراه صاحب جواز"
                    name="licenseOwnerPhone"
                    rules={[
                      {
                        required: true,
                        message: "تلفن همراه صاحب جواز را وارد کنید",
                      },
                      {
                        pattern: /^(09|۰۹)[\d\u06F0-\u06F9]{9}$/,
                        message: "تلفن همراه صاحب جواز معتبر نمیباشد",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="کد ملی صاحب جواز"
                    name="licenseOwnerNationalCode"
                    rules={[
                      {
                        required: true,
                        message: "کد ملی صاحب جواز را وارد کنید",
                      },
                      {
                        pattern: /^(?:[0-9\u06F0-\u06F9]){10}$/,
                        message: "کد ملی صاحب جواز معتبر نمیباشد",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="وضعیت ملکی آژانس"
                    name="agencyDepositStatus"
                    rules={[
                      {
                        required: true,
                        message: "وضعیت ملکی آژانس را انتخاب کنید",
                      },
                    ]}
                  >
                    <Select loading={baseTypeLoading} options={baseTypes} />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label="نوع آژانس" name="agencyType">
                    <AgencyType />
                  </Form.Item>
                </Col>

                <Col span={8}>
                  <Form.Item
                    label="نام مدیر"
                    name="managerName"
                    rules={[
                      {
                        pattern: /^[\u0600-\u06FF\s]+$/,
                        message: "نام مدیر معتبر نمیباشد",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="نام‌خانوادگی مدیر"
                    name="managerFamily"
                    rules={[
                      {
                        pattern: /^[\u0600-\u06FF\s]+$/,
                        message: "نام‌خانوادگی مدیر معتبر نمیباشد",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="نام مستعار مدیر"
                    name="managerNickName"
                    rules={[
                      {
                        pattern: /^[\u0600-\u06FF\s]+$/,
                        message: "نام مستعار مدیر معتبر نمیباشد",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="تلفن همراه مدیر"
                    name="managerPhoneNumber"
                    rules={[
                      {
                        pattern: /^(09|۰۹)[\d\u06F0-\u06F9]{9}$/,
                        message: "تلفن همراه مدیر معتبر نمیباشد",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="کد‌ملی مدیر"
                    name="managerNationalCode"
                    rules={[
                      {
                        pattern: /^(?:[0-9\u06F0-\u06F9]){10}$/,
                        message: "کد‌ملی مدیر معتبر نمیباشد",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
              </Row>
            </Col>

            <Col span={4} className="min-h-[128px]">
              <Form.Item
                className="mb-0"
                valuePropName="fileList"
                label="تصویر جواز کسب"
                name="agencyLicenseImage"
              >
                <ImageUpload
                  setFileId={setLicenseId}
                  setFileLoading={setLicenseIdLoading}
                  image={licenseImageResponse}
                />
              </Form.Item>
            </Col>
            <Col span={20}>
              <Row gutter={24} align="middle">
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
                    rules={[{ required: true, message: "شهر را انتخاب کنید" }]}
                  >
                    <Cities stateId={stateId} />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="محله"
                    name="region"
                    rules={[{ required: true, message: "محله را انتخاب کنید" }]}
                  >
                    <Regions cityId={cityId} />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
            <Col span={20}>
              <Form.Item
                label="آدرس آژانس"
                name="agencyAddress"
                rules={[
                  { required: true, message: "آدرس آژانس را وارد کنید" },
                  {
                    pattern: /^[\u0600-\u06FF\s]+$/,
                    message: "آدرس آژانس معتبر نمیباشد",
                  },
                ]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={10}>
              <Form.Item
                label="توضیحات"
                name="agencyDescription"
                rules={[
                  {
                    pattern: /^[\u0600-\u06FF\u06F0-\u06F9\d\s]+$/,
                    message: "توضیحات معتبر نمیباشد",
                  },
                ]}
              >
                <TextArea />
              </Form.Item>
            </Col>
            <Col span={10}>
              <Form.Item
                label="درباره آژانس"
                name="aboutAgency"
                rules={[
                  {
                    pattern: /^[\u0600-\u06FF\u06F0-\u06F9\d\s]+$/,
                    message: "توضیحات درباره آژانس معتبر نمیباشد",
                  },
                ]}
              >
                <TextArea />
              </Form.Item>
            </Col>
            <Col span={20}>
              <Form.Item
                label={
                  <label>
                    <span className="text-primary">مدیران معاملات:</span> (در
                    صورت وجود مدیران معاملات متعدد نام مدیران معاملات را با ،
                    جدا کنید)
                  </label>
                }
                name="managers"
                rules={[
                  {
                    pattern: /^[\u0600-\u06FF\s]+$/,
                    message: "نام وارد شده معتبر نمیباشد",
                  },
                ]}
              >
                <Input />
              </Form.Item>
            </Col>
            {id && (
              <Col span={20}>
                <Row gutter={24}>
                  <Col span={8}>
                    <Form.Item label="ثبت کننده آژانس" name="adminName">
                      <AgencyAdminList />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    تاریخ ثبت آژانس
                    <br /> {jalaliDayJsConverter(times.createdTime)}
                  </Col>
                  <Col span={8}>
                    تاریخ پایان فعال سازی آژانس
                    <br />
                    {jalaliDayJsConverter(times.expirationTime)}
                  </Col>
                </Row>
              </Col>
            )}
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
                <Form.Item
                  name="isSelected"
                  valuePropName="checked"
                  className="m-0"
                >
                  <Checkbox>
                    آگهی برگزیده{" "}
                    <strong>
                      (نمایش به عنوان آژانس برگزیده در بخش عمومی سایت)
                    </strong>
                  </Checkbox>
                </Form.Item>
              </div>
            </Col>
          </Row>
          <div className="text-end">
            <Button
              type="primary"
              size="large"
              icon={id ? <EditOutlined /> : <CheckOutlined />}
              htmlType="submit"
              loading={
                fileLoading ||
                licenseIdLoading ||
                registerLoading ||
                editLoading
              }
            >
              {id ? "ویرایش آژانس" : "ثبت آژانس"}
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default Index;
