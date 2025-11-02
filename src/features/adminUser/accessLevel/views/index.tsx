"use client";
import { CheckOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Checkbox,
  Col,
  Flex,
  Form,
  Input,
  Radio,
  Row,
  Select,
} from "antd";
import { useEffect, useState } from "react";

import PageTitle from "@/components/PageTitle/PageTitle";
const { Option } = Select;

type OptionType = { value: string; label: string; children?: OptionType[] };

const rolesOptions: OptionType[] = [
  { value: "35", label: "مدیریت دفاتر اسناد رسمی و مدیریت مطلب و تولید لینک" },
  { value: "40", label: "Report" },
  { value: "30", label: "پشتیبان" },
  { value: "49", label: "تست ابرآروان" },
  { value: "44", label: "تولید URL شبکه های اجتماعی" },
  { value: "23", label: "سرپرست  آگهی مرتبط ملکی" },
  { value: "62", label: "سرپرست QC" },
  { value: "13", label: "سرپرست آگهی" },
  { value: "37", label: "سرپرست بازرگانی" },
  { value: "53", label: "سرپرست پیگیری آژانس و آگهی ها" },
  { value: "55", label: "سرپرست تایید فایل" },
  { value: "36", label: "سرپرست ثبت آژانس املاک و مدیریت سفارشات" },
  { value: "60", label: "سرپرست درخواست ملکی" },
  { value: "51", label: "سرپرست دیجیتال مارکتینگ" },
  { value: "20", label: "سرپرست سایت" },
  { value: "15", label: "سرپرست سفارشات و پیام ها" },
  { value: "24", label: "سرپرست شبکه های اجتماعی" },
  { value: "39", label: "سرپرست شبکه های اجتماعی و سرپرست مطلب" },
  { value: "34", label: "سرپرست شبکه های اجتماعی و مدیریت مطالب و آژانس" },
  { value: "28", label: "سرپرست گزارشات" },
  { value: "27", label: "سرپرست مدیریت املاک" },
  { value: "50", label: "سرپرست مدیریت املاک و آژانس" },
  { value: "18", label: "سرپرست مطلب" },
  { value: "12", label: "سرپرست ملکی" },
  { value: "33", label: "سرپرست ملکی و گزارش درستی ملک" },
  { value: "21", label: "سرپرست منابع انسانی" },
  { value: "32", label: "سرپرست نوار ساحلی" },
  { value: "58", label: "سرپرست نیازمندی" },
  { value: "41", label: "سفارشات شبکه های اجتماعی" },
  { value: "59", label: "کارشناس QC" },
  { value: "31", label: "کارشناس بازرگانی" },
  { value: "47", label: "کارشناس بازرگانی شهرستان" },
  { value: "54", label: "کارشناس بازرگانی و پیگیری درخواست" },
  { value: "19", label: "کارشناس ثبت نیاز روز" },
  { value: "57", label: "کارشناس نیازمندی" },
  { value: "29", label: "گزارش آژانس ها" },
  { value: "46", label: "گزارش فعالیت آژانس در شهرستان" },
  { value: "43", label: "گزارش گیری املاک و آژانس" },
  { value: "11", label: "مدیر سایت" },
  { value: "22", label: "مدیر کل سایت" },
  { value: "45", label: "مدیریت استخدام" },
  { value: "38", label: "مدیریت املاک" },
  { value: "52", label: "مدیریت ثبت امکانات شهری" },
  { value: "63", label: "مدیریت سئو سایت" },
  { value: "56", label: "مدیریت نیازمندی" },
  { value: "42", label: "مشاور مستقل" },
  { value: "48", label: "نمایندگی ثبت آژانس املاک" },
];

const accessLevelOptions: OptionType[] = [
  {
    value: "1",
    label: "مدیریت املاک",
    children: [
      { value: "2", label: "لیست املاک ثبت شده" },
      { value: "64", label: "لیست املاک سیاه" },
      { value: "65", label: "سفارشات شبکه های اجتماعی" },
      { value: "84", label: "لیست املاک تکراری" },
      { value: "86", label: "گزارش مدیریت املاک" },
      { value: "93", label: "لیست درخواست ملکی" },
      { value: "132", label: "لیست منتظر تائید قیمت" },
    ],
  },
  {
    value: "3",
    label: "مديريت اطلاعات پايه",
    children: [
      { value: "22", label: "اطلاعات پایه آگهی" },
      { value: "23", label: "اطلاعات پایه مطالب" },
      { value: "69", label: "اطلاعات مربوط به Seo" },
      { value: "73", label: "اطلاعات مربوط به نوع ملک" },
      { value: "91", label: "تولید URL" },
      { value: "97", label: "اطلاعات پایه پرسش و پاسخ" },
      { value: "121", label: "مدیریت SEO" },
      { value: "137", label: "تعریف پکیج های آژانس های املاک" },
      { value: "149", label: "اطلاعات پایه محصول" },
      { value: "150", label: "افزودن محصول جدید" },
    ],
  },
  {
    value: "4",
    label: "مدیریت کاربران",
    children: [
      { value: "24", label: "لیست کاربران داخلی" },
      { value: "27", label: "ثبت کاربر داخلی" },
      { value: "30", label: "تعریف سطح دسترسی ها" },
      { value: "90", label: "لیست کل کاربران" },
      { value: "119", label: "لیست تصویر کاربران" },
    ],
  },
  {
    value: "5",
    label: "مدیریت آگهی ها",
    children: [
      { value: "32", label: "لیست درخواست آگهی" },
      { value: "33", label: "لیست آگهی ها" },
      { value: "34", label: "ثبت آگهی" },
      { value: "79", label: "ثبت مرتبط ملکی" },
      { value: "80", label: "لیست مرتبط ملکی" },
    ],
  },
  {
    value: "6",
    label: "مدیریت درخواست ها",
    children: [{ value: "36", label: "لیست درخواست های ثبت شده" }],
  },
  {
    value: "7",
    label: "مدیریت مطالب عمومی",
    children: [
      { value: "40", label: "لیست مطالب" },
      { value: "41", label: "ثبت مطلب" },
      { value: "77", label: "ثبت درباره شهرها" },
      { value: "78", label: "لیست درباره شهرها" },
      { value: "95", label: "لیست پرسش و پاسخ" },
      { value: "116", label: "ثبت امکانات شهری" },
      { value: "117", label: "لیست امکانات شهری" },
    ],
  },
  {
    value: "8",
    label: "مدیریت پیام ها",
    children: [
      { value: "42", label: "انتقادات و پیشنهادات" },
      { value: "43", label: "نظرات اپلیکیشن موبایل" },
      { value: "44", label: "نظرات مطالب عمومی" },
      { value: "45", label: "گزارش درستی ملک ها" },
      { value: "46", label: "نظرات آگهی ها" },
      { value: "55", label: "تماس با ما" },
      { value: "96", label: "نظرات پرسش و پاسخ" },
      { value: "108", label: "نظرات کتاب" },
      { value: "120", label: "چت آنلاین" },
    ],
  },
  {
    value: "17",
    label: "مدیریت سفارشات",
    children: [
      { value: "47", label: "سفارشات نرم افزار دلتانت" },
      { value: "48", label: "سفارشات طراحی وب سایت" },
      { value: "139", label: "سفارشات افزایش بازدید" },
    ],
  },
  {
    value: "18",
    label: "مدیریت پرداخت ها",
    children: [
      { value: "49", label: "لیست پرداخت ها" },
      { value: "85", label: "لیست جزئیات پرداخت" },
    ],
  },
  {
    value: "66",
    label: "مدیریت استخدام",
    children: [
      { value: "67", label: "ثبت آگهی استخدام" },
      { value: "68", label: "لیست آگهی های استخدامی" },
      { value: "133", label: "لیست رزومه های دریافتی" },
    ],
  },
  {
    value: "70",
    label: "اطلاعات شهرها",
    children: [
      { value: "71", label: "تنظیمات شهرها" },
      { value: "72", label: "اطلاعات پایه استان و شهر" },
    ],
  },
  {
    value: "74",
    label: "مدیریت آژانس های املاک",
    children: [
      { value: "75", label: "ثبت آژانس املاک" },
      { value: "76", label: "لیست آژانس های املاک" },
      { value: "89", label: "لیست درخواست آژانس های املاک" },
      { value: "92", label: "گزارش املاک مشاوران آژانس" },
      { value: "94", label: "گزارش فعالیت آژانس ها" },
      { value: "100", label: "لیست املاک مشاور آژانس" },
      { value: "138", label: "بنرهای آژانس های املاک" },
    ],
  },
  {
    value: "81",
    label: "مدیریت دفاتر اسناد رسمی",
    children: [
      { value: "82", label: "ثبت دفتر اسناد رسمی" },
      { value: "83", label: "لیست دفاتر اسناد رسمی" },
    ],
  },
  {
    value: "87",
    label: "پنل مدیر آژانس",
    children: [{ value: "88", label: "صفحه اصلی" }],
  },
  {
    value: "98",
    label: "مشارکت در ساخت",
    children: [{ value: "99", label: "لیست سازندگان" }],
  },
  {
    value: "103",
    label: "مدیریت مشاوران مستقل",
    children: [
      { value: "101", label: "گزارش املاک مشاوران مستقل" },
      { value: "102", label: "لیست املاک مشاور مستقل" },
      { value: "104", label: "ثبت مشاور مستقل" },
      { value: "105", label: "لیست مشاوران مستقل" },
      { value: "109", label: "لیست درخواست ها" },
    ],
  },
  {
    value: "106",
    label: "مدیریت کمپین کتاب",
    children: [{ value: "107", label: "لیست کتابها" }],
  },
  {
    value: "110",
    label: "لبخند طلایی",
    children: [
      { value: "111", label: "گزارش لبخند طلایی" },
      { value: "112", label: "ارسال پیامک لبخند طلایی" },
    ],
  },
  {
    value: "113",
    label: "ریز دسترسی ها",
    children: [
      { value: "114", label: "نمایش لیست ادمین آژانس" },
      { value: "115", label: "داده همه ثبت کننده ها را ببیند" },
      { value: "118", label: "گزارش همه ثبت کننده ها را ببیند" },
    ],
  },
  {
    value: "122",
    label: "مدیریت کش",
    children: [
      { value: "123", label: "صفحه اصلی شهرها" },
      { value: "124", label: "آگهی ها" },
      { value: "125", label: "درباره منطقه ها" },
      { value: "126", label: "پروفایل آژانس ها" },
      { value: "127", label: "آژانس های برگزیده" },
      { value: "128", label: "دفاتر اسناد رسمی" },
      { value: "129", label: "استپر" },
      { value: "155", label: "آژانس های فعال صفحه اصلی  و لینک ها" },
    ],
  },
  {
    value: "130",
    label: "مدیریت پیامک",
    children: [
      { value: "131", label: "ارسال پیامک" },
      { value: "134", label: "لیست پیامک" },
    ],
  },
  {
    value: "135",
    label: "مدیریت اپلیکیشن",
    children: [{ value: "136", label: "مدیریت توکن" }],
  },
  {
    value: "140",
    label: "مدیریت نیازمندی",
    children: [
      { value: "141", label: "لیست نیازمندی" },
      { value: "142", label: "ثبت نیازمندی" },
      { value: "143", label: "لیست گروه های نیازمندی" },
      { value: "145", label: "لیست امکانات نیازمندی" },
      { value: "151", label: "لیست شهر نیازمندی" },
    ],
  },
  {
    value: "146",
    label: "مدیریت پشتیبانی",
    children: [
      { value: "147", label: "حذف ملک مشاور" },
      { value: "148", label: "ثبت سهمیه مشاور" },
    ],
  },
  {
    value: "152",
    label: "مدیریت کیف پول",
    children: [
      { value: "153", label: "شارژ کیف پول مشاوران" },
      { value: "154", label: "لیست تراکنش های مشاوران" },
      { value: "156", label: "شارژ کیف پول آژانس ها" },
      { value: "157", label: "لیست تراکنش های آژانس ها" },
    ],
  },
  {
    value: "158",
    label: "صندوق پیام کاربران",
    children: [
      { value: "159", label: "تنظیمات صندوق پیام" },
      { value: "160", label: "ارسال پیام" },
    ],
  },
];

interface RoleValues {
  roleManagementFormMode: "newRole" | "editRole";
  roleName: string;
}

interface AccessLevelValues {
  roles: string;
  accessLevel: string;
}

type RoleFormMode = RoleValues["roleManagementFormMode"];

const Index = () => {
  const [rolesMangement] = Form.useForm();
  const [accessLevelManagement] = Form.useForm();
  const [roleManagementFormMode, setRoleManagementFormMode] =
    useState<RoleFormMode>("newRole");
  const [checkboxOptions, setCheckboxOptions] = useState<OptionType[]>();

  useEffect(() => {
    const selectedAccessLevel = accessLevelOptions.find(
      (accessLevel) =>
        accessLevel.value === accessLevelManagement.getFieldValue("accessLevel")
    );
    setCheckboxOptions(selectedAccessLevel?.children || []);
  }, [accessLevelManagement]);

  const onRoleValuesChange = (
    changedValues: Partial<RoleValues>,
    allValues: RoleValues
  ) => {
    const selectedRole = rolesOptions.find(
      (role) => role.value === allValues.roleName
    );
    if (changedValues.roleManagementFormMode) {
      setRoleManagementFormMode(changedValues.roleManagementFormMode);

      if (changedValues.roleManagementFormMode === "newRole") {
        rolesMangement.setFieldValue(["rolesMangement", "roleNameInput"], "");
      }
      if (changedValues.roleManagementFormMode === "editRole") {
        rolesMangement.setFieldValue(
          ["rolesMangement", "roleNameInput"],
          selectedRole?.label || ""
        );
      }
    }
    if (roleManagementFormMode === "editRole" && changedValues.roleName) {
      rolesMangement.setFieldValue(
        ["rolesMangement", "roleNameInput"],
        selectedRole?.label || ""
      );
    }
  };

  const onAccessLevelValuesChange = (
    changedValues: Partial<AccessLevelValues>,
    allValues: AccessLevelValues
  ) => {
    const selectedAccessLevel = accessLevelOptions.find(
      (accessLevel) => accessLevel.value === allValues.accessLevel
    );
    if (changedValues.accessLevel) {
      setCheckboxOptions(selectedAccessLevel?.children || []);
    }
  };

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <PageTitle title="مدیریت نقش ها" />
        <Form
          name="rolesMangement"
          form={rolesMangement}
          layout="vertical"
          initialValues={{
            roleManagementFormMode: roleManagementFormMode,
            rolesMangement: {
              roleName: "35",
              roleNameInput: "",
            },
          }}
          onFinish={(values) => console.log(values)}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          onValuesChange={onRoleValuesChange}
          autoComplete="off"
        >
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={24}>
              <Form.Item name="roleManagementFormMode">
                <Radio.Group value={roleManagementFormMode}>
                  <Radio.Button value="newRole">نقش جدید</Radio.Button>
                  <Radio.Button value="editRole">ویرایش نقش</Radio.Button>
                </Radio.Group>
              </Form.Item>
            </Col>
            <Col span={16}>
              <Form.Item>
                <Flex gap={24}>
                  <Form.Item noStyle name="roleName">
                    <Select disabled={roleManagementFormMode === "newRole"}>
                      {rolesOptions.map((option) => (
                        <Option key={option.value} value={option.value}>
                          {option.label}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>

                  <Form.Item noStyle name="roleNameInput">
                    <Input placeholder="نام نقش" />
                  </Form.Item>
                </Flex>
              </Form.Item>
            </Col>
            <Col span={24} className="text-start">
              <Button
                type="primary"
                size="large"
                icon={
                  roleManagementFormMode === "newRole" ? (
                    <PlusOutlined />
                  ) : (
                    <EditOutlined />
                  )
                }
                htmlType="submit"
              >
                {roleManagementFormMode === "newRole"
                  ? "افزودن اطلاعات"
                  : "ویرایش اطلاعات"}
              </Button>
            </Col>
          </Row>
        </Form>

        <PageTitle title="تخصیص دسترسی به نقش ها" />
        <Form
          name="accessLevelManagement"
          form={accessLevelManagement}
          layout="vertical"
          initialValues={{
            roles: "35",
            accessLevel: "1",
            accessLevelAttributes: [
              "91",
              "40",
              "41",
              "77",
              "78",
              "95",
              "82",
              "83",
            ],
          }}
          onFinish={(values) => console.log(values)}
          onValuesChange={onAccessLevelValuesChange}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <Row gutter={24} align="top" className="mb-6">
            <Col span={8}>
              <Form.Item name="roles">
                <Select>
                  {rolesOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="accessLevel">
                <Select>
                  {accessLevelOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                className="w-full border border-gray-300 rounded-md p-4"
                name="accessLevelAttributes"
              >
                <Checkbox.Group
                  className="grid grid-cols-5 gap-y-6"
                  options={checkboxOptions}
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Button
                type="primary"
                size="large"
                icon={<CheckOutlined />}
                htmlType="submit"
              >
                افزودن اطلاعات
              </Button>
            </Col>
          </Row>
        </Form>

        <PageTitle title="مشاهده نقش ها و دسترسی ها" />
      </Card>
    </div>
  );
};

export default Index;
