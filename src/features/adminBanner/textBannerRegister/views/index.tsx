"use client";
import FileUpload from "@/components/FileUpload/FileUpload";
import ImageUpload from "@/components/ImageUpload/ImageUpload";
import PageTitle from "@/components/PageTitle/PageTitle";
import TextEditor from "@/components/TextEditor/TextEditor";
import {
  ArrowRightOutlined,
  CheckOutlined,
  ExclamationCircleFilled,
} from "@ant-design/icons";
import { Button, Card, Checkbox, Col, Form, Input, Row, Select } from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import TextArea from "antd/es/input/TextArea";
import Link from "next/link";

const { Option } = Select;

type OptionType = { value: string; label: string };
const bannerPositionOptions: OptionType[] = [
  { value: "1", label: "بنر صفحه اصلی" },
  { value: "2", label: "بنر جزئیات ملک" },
  { value: "5", label: "بنر صفحه اصلی شهرها جایگاه 1" },
  { value: "6", label: "بنر لیست جستجو" },
  { value: "13", label: "بنر لیست آگهی ها" },
  { value: "16", label: "بنر صفحه سپردن ملک" },
  { value: "17", label: "بنر صفحه شهرهای ساحلی" },
  { value: "18", label: "بنر صفحه جزئیات آگهی" },
  { value: "19", label: "بنر صفحه جالب و دیدنی" },
  { value: "20", label: "بنر صفحه اخبار ملکی" },
  { value: "23", label: "جایگاه میانی لیست جستجوی مطالب" },
  { value: "31", label: "بنر مشخصات سازندگان" },
  { value: "32", label: "بنر ثبت سازنده" },
  { value: "33", label: "بنر صفحه اصلی پنل مشاوران مستقل" },
  { value: "35", label: "لیست ویدیوها" },
  { value: "36", label: "بنر جزئیات ویدیوها" },
  { value: "37", label: "بنر جزئیات ملک" },
  { value: "38", label: "بنر صفحه اصلی شهرها جایگاه 2" },
  { value: "39", label: "بنر صفحه اصلی شهرها جایگاه 3" },
  { value: "40", label: "بنر صفحه اصلی شهرها جایگاه 4" },
  { value: "41", label: "جایگاه سایر آگهی های ویژه" },
  { value: "50", label: "نمایش در نیازمندیهای اپلیکیشن مجله" },
];

const depositKindOptions: OptionType[] = [
  { value: "-1", label: "همه موارد" },
  { value: "1", label: "آپارتمان" },
  { value: "2", label: "آپارتمان اداری" },
  { value: "3", label: "آپارتمان موقعیت اداری" },
  { value: "4", label: "خانه - ویلا" },
  { value: "5", label: "خانه ، ویلا ، کلنگی" },
  { value: "6", label: "مجتمع آپارتمانی ، مستغلات" },
  { value: "7", label: "زمین" },
  { value: "8", label: "تجاری ، مغازه" },
  { value: "13", label: "باغ و باغچه" },
  { value: "14", label: "صنعتی و زراعی" },
  { value: "16", label: "مشارکت درساخت" },
];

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
const paymentTypeOptions: OptionType[] = [
  { value: "2", label: "درج فیش واریزی" },
  { value: "3", label: "حواله بانکی" },
  { value: "4", label: "پرداخت نقدی" },
  { value: "5", label: "کسر از شارژ" },
  { value: "6", label: "بدون پرداخت" },
  { value: "7", label: "برگشت به حساب" },
  { value: "8", label: "کسر از بسته" },
];

const Index = () => {
  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <div className="flex items-center mb-4">
          <div className="flex items-center gap-2">
            <Link href="/adminBanner/register">
              <Button
                type="primary"
                shape="circle"
                icon={<ArrowRightOutlined />}
              />
            </Link>
            <h1 className="text-lg font-bold">ثبت آگهی متنی</h1>
          </div>
        </div>
        <Form
          name="textBannerRegister"
          layout="vertical"
          initialValues={{}}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <PageTitle title="متن و تصاویر آگهی" />
            <Col span={12}>
              <Form.Item
                label="عنوان آگهی"
                name="bannerTitle"
                rules={[{ required: true, message: "عنوان آگهی را وارد کنید" }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="آدرس سایت" name="siteUrl">
                <Input />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                label="خلاصه آگهی"
                name="bannerSummary"
                rules={[{ required: true, message: "خلاصه آگهی را وارد کنید" }]}
              >
                <TextArea rows={6} />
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
              <Form.Item
                className="[&_.ant-form-item-explain-error]:text-right"
                valuePropName="fileList"
                label="تصاویر آگهی"
                name="bannerImages"
                rules={[
                  { required: true, message: "تصاویر آگهی را وارد کنید" },
                ]}
              >
                <ImageUpload onChange={() => []} maxCount={8} />
              </Form.Item>
              <div className="mb-4 text-base text-gray-500">
                <span className="text-primary">
                  <ExclamationCircleFilled /> نکته:
                </span>{" "}
                تصویر اول به عنوان تصویر اصلی آگهی می باشد.
              </div>
            </Col>
            <Col span={24}>
              <Form.Item label="لینک ویدئو در آپارات" name="bannerVideoUrl">
                <Input />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                className="
                 [&_.ant-upload-wrapper]:flex 
                 [&_.ant-upload-wrapper]:gap-2"
                label="ارسال فایل"
                name="bannerFile"
                valuePropName="fileList"
              >
                <FileUpload fileList={[]} onChange={() => []} />
              </Form.Item>
            </Col>
            <PageTitle title="اطلاعات پایه" />

            <Col span={8}>
              <Form.Item
                label="نام آگهی دهنده"
                name="bannerUserName"
                rules={[
                  { required: true, message: "نام آگهی دهنده را وارد کنید" },
                ]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="تلفن همراه"
                name="bannerUserPhone"
                rules={[{ required: true, message: "تلفن همراه را وارد کنید" }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="ایمیل آگهی دهنده" name="bannerUserEmail">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="استان"
                name="province"
                rules={[{ required: true, message: "استان را وارد کنید" }]}
              >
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
              <Form.Item
                label="شهر"
                name="city"
                rules={[{ required: true, message: "شهر را وارد کنید" }]}
              >
                <Select placeholder="انتخاب شهر"></Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="نوع ملک"
                name="depositKind"
                rules={[{ required: true, message: "نوع ملک را وارد کنید" }]}
              >
                <Select placeholder="انتخاب کنید" allowClear>
                  {depositKindOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <PageTitle title="انتخاب جایگاه و وضعیت پرداخت" />

            <Col span={8}>
              <Form.Item
                label="جایگاه آگهی"
                name="bannerPosition"
                rules={[
                  { required: true, message: "جایگاه آگهی را وارد کنید" },
                ]}
              >
                <Select placeholder="انتخاب کنید" allowClear>
                  {bannerPositionOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="مدت زمان نمایش"
                name="bannerDuration"
                rules={[
                  { required: true, message: "مدت زمان نمایش را وارد کنید" },
                ]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="نوع پرداخت"
                name="paymentType"
                rules={[{ required: true, message: "نوع پرداخت را وارد کنید" }]}
              >
                <Select placeholder="انتخاب کنید" allowClear>
                  {paymentTypeOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="مبلغ واریزی"
                name="bannerPrice"
                rules={[
                  { required: true, message: "مبلغ واریزی را وارد کنید" },
                ]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="تاریخ شروع آگهی"
                name="bannerStartDate"
                rules={[
                  { required: true, message: "تاریخ شروع آگهی را وارد کنید" },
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
                label="تاریخ واریز"
                name="bannerPaymentDate"
                rules={[
                  { required: true, message: "تاریخ واریز را وارد کنید" },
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
                label="نام بانک"
                name="bankName"
                rules={[{ required: true, message: "نام بانک را وارد کنید" }]}
              >
                <Select placeholder="انتخاب کنید" allowClear>
                  {bankNameOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="شماره فیش / پیگیری"
                name="bannerReceiptNumber"
                rules={[{ required: true, message: "شماره فیش را وارد کنید" }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="توضیحات" name="bannerDescription">
                <TextArea rows={6} />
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
                <Form.Item
                  name="isSpecial"
                  valuePropName="checked"
                  className="m-0"
                >
                  <Checkbox>
                    آگهی ویژه <strong>(نمایش آگهی در همه شهرها)</strong>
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
                ثبت اطلاعات
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

export default Index;
