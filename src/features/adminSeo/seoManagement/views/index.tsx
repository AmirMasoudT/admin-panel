"use client";
import PageTitle from "@/components/PageTitle/PageTitle";
import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Row, Select } from "antd";

const { Option } = Select;

type OptionType = { value: string; label: string };

const positionSelect: OptionType[] = [
  { value: "2", label: "صفحه اول" },
  { value: "1", label: "صفحه شهر" },
  { value: "3", label: "صفحه جستجو" },
  { value: "5", label: "صفحه ثبت ملک" },
  { value: "6", label: "صفحه تقاضا ملک" },
  { value: "-2", label: "درباره منطقه" },
  { value: "7", label: "لیست آگهی ها" },
  { value: "8", label: "فوتر صفحه اول" },
];

const provinceOptions: OptionType[] = [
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

const dealKindOptions: OptionType[] = [
  { value: "0", label: "انتخاب کنید" },
  { value: "1", label: "خرید" },
  { value: "2", label: "اجاره" },
  { value: "3", label: "مشارکت در ساخت" },
  { value: "5", label: "سرقفلي" },
];

const depositKindOptions: OptionType[] = [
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

const Index = () => {
  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <PageTitle title="اطلاعات مربوط به سئو" />
        <Form
          name="seoManagementList"
          layout="vertical"
          initialValues={{}}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={6}>
              <Form.Item label="انتخاب جایگاه" name="positionSelect">
                <Select placeholder="انتخاب کنید" allowClear>
                  {positionSelect.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={6}>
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
            <Col span={6}>
              <Form.Item label="شهر" name="city">
                <Select placeholder="انتخاب کنید"></Select>
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="نوع معامله" name="dealKind">
                <Select placeholder="انتخاب کنید">
                  {dealKindOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="نوع ملک" name="depositKind">
                <Select placeholder="انتخاب کنید">
                  {depositKindOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="منطقه شهرداری" name="region">
                <Select placeholder="منطقه شهرداری"></Select>
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="محله" name="neighborhood">
                <Select placeholder="محله"></Select>
              </Form.Item>
            </Col>
            <Col span={6} className="text-end">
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
        <Button type="primary" size="large" icon={<PlusOutlined />}>
          افزودن صفحه جدید
        </Button>
      </Card>
    </div>
  );
};

export default Index;
