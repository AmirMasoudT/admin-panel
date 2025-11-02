import {
  CommentOutlined,
  CreditCardFilled,
  FileImageOutlined,
  FileOutlined,
  HomeFilled,
  SettingFilled,
  ShoppingFilled,
  UserAddOutlined,
} from "@ant-design/icons";
import {
  FaUsers,
  FaUserSecret,
  FaMobileAlt,
  FaDollarSign,
} from "react-icons/fa";

export type MenuDataItem = {
  hrefKey: string;
  label: string;
  icon?: React.ReactNode;
  children?: MenuDataItem[];
};

export const menuData: MenuDataItem[] = [
  {
    hrefKey: "adminDeposit",
    label: "مدیریت املاک",
    icon: <HomeFilled />,
    children: [
      {
        hrefKey: "/adminDeposit/depositList",
        label: "لیست املاک ثبت شده",
      },
      {
        hrefKey: "/adminDeposit/depositBlackList",
        label: "لیست املاک سیاه",
      },
      {
        hrefKey: "/adminDeposit/depositRepeatList",
        label: "لیست املاک تکراری",
      },
      {
        hrefKey: "/adminDeposit/depositReportList",
        label: "گزارش مدیریت املاک",
      },
      {
        hrefKey: "/adminDemand/demandList",
        label: "لیست درخواست ملکی",
      },
    ],
  },
  {
    hrefKey: "adminBanner",
    label: "مدیریت آگهی ها",
    icon: <FileImageOutlined />,
    children: [
      {
        hrefKey: "/adminBanner/register",
        label: "ثبت آگهی",
      },
      {
        hrefKey: "/adminBanner/bannerList",
        label: "لیست آگهی ها",
      },
      {
        hrefKey: "/adminBanner/bannerRequestList",
        label: "لیست درخواست آگهی",
      },
    ],
  },
  {
    hrefKey: "adminContent",
    label: "مدیریت مطالب عمومی",
    icon: <FileOutlined />,
    children: [
      {
        hrefKey: "/adminContent/aboutCityRegister",
        label: "ثبت درباره شهرها",
      },
      {
        hrefKey: "/adminContent/aboutCityList",
        label: "لیست درباره شهرها",
      },
      {
        hrefKey: "/adminContent/facilityRegister",
        label: "ثبت امکانات شهری",
      },
      {
        hrefKey: "/adminContent/facilityList",
        label: "لیست امکانات شهری",
      },
    ],
  },
  {
    hrefKey: "adminComment",
    label: "مدیریت پیام ها",
    icon: <CommentOutlined />,
    children: [
      {
        hrefKey: "/adminComment/contactUs",
        label: "تماس با ما",
      },
      {
        hrefKey: "/adminComment/offerCommentList",
        label: "انتقادات و پیشنهادات",
      },
      {
        hrefKey: "/adminComment/mobileCommentList",
        label: "نظرات اپلیکیشن موبایل",
      },
      {
        hrefKey: "/adminComment/depositFailureCommentList",
        label: "گزارش درستی ملک ها",
      },
    ],
  },
  {
    hrefKey: "adminOrder",
    label: "مدیریت سفارشات",
    icon: <ShoppingFilled />,
    children: [
      {
        hrefKey: "/adminOrder/increaseView",
        label: "سفارشات افزایش بازدید",
      },
    ],
  },
  {
    hrefKey: "adminPayment",
    label: "مدیریت پرداخت ها",
    icon: <CreditCardFilled />,
    children: [
      {
        hrefKey: "/adminPayment/paymentList",
        label: "لیست پرداخت ها",
      },
    ],
  },
  {
    hrefKey: "adminBaseInfo",
    label: "مدیریت اطلاعات پایه",
    icon: <SettingFilled />,
    children: [
      {
        hrefKey: "/adminBaseInfo/bannerType",
        label: "اطلاعات پایه آگهی",
      },
      {
        hrefKey: "/adminBaseInfo/propertyTypeManagement",
        label: "اطلاعات مربوط به نوع ملک",
      },
      {
        hrefKey: "/adminBaseInfo/baseInfo",
        label: "اطلاعات مربوط به SEO",
      },
      {
        hrefKey: "/adminSeo/seoManagement",
        label: "مدیریت SEO",
      },
    ],
  },
  {
    hrefKey: "adminUser",
    label: "مدیریت کاربران",
    icon: <FaUsers />,
    children: [
      {
        hrefKey: "/adminUser/employeeUserRegister",
        label: "ثبت کاربر داخلی",
      },
      {
        hrefKey: "/adminUser/userList",
        label: "لیست کاربران داخلی",
      },
      {
        hrefKey: "/adminUser/accessLevel",
        label: "تعریف سطح دسترسی ها",
      },
      {
        hrefKey: "/adminUser/allUsersList",
        label: "لیست کل کاربران",
      },
      {
        hrefKey: "/adminUser/listInvalidImage",
        label: "لیست تصویر کاربران",
      },
    ],
  },
  {
    hrefKey: "adminJob",
    label: "مدیریت استخدام",
    icon: <UserAddOutlined />,
    children: [
      {
        hrefKey: "/adminJob/jobRegister",
        label: "ثبت آگهی استخدام",
      },
      {
        hrefKey: "/adminJob/jobList",
        label: "لیست آگهی های استخدامی",
      },
      {
        hrefKey: "/adminJob/resumeList",
        label: "لیست رزومه های دریافتی",
      },
    ],
  },
  {
    hrefKey: "adminAgencies",
    label: "مدیریت آژانس های املاک",
    icon: <FaUserSecret />,
    children: [
      {
        hrefKey: "/adminAgencies/register",
        label: "ثبت آژانس املاک",
      },
      {
        hrefKey: "/adminAgencies/list",
        label: "لیست آژانس های املاک",
      },
      {
        hrefKey: "/adminAgencies/requestList",
        label: "لیست درخواست های آژانس های املاک",
      },
      {
        hrefKey: "/adminAgencies/reportAgencies",
        label: "گزارش فعالیت آژانس ها",
      },
      {
        hrefKey: "/adminAgencies/reportProperty",
        label: "گزارش املاک مشاوران آژانس",
      },
      {
        hrefKey: "/adminAgencies/reportAgent",
        label: "لیست املاک مشاور آژانس",
      },
    ],
  },
  {
    hrefKey: "adminIndependent",
    label: "مدیریت مشاوران مستقل",
    icon: <FaUserSecret />,
    children: [
      {
        hrefKey: "/adminAgencies/independentInsertAgent",
        label: "ثبت مشاور مستقل",
      },
      {
        hrefKey: "/adminAgencies/independentAgentList",
        label: "لیست مشاوران مستقل",
      },
      {
        hrefKey: "/adminAgencies/independentReportProperty",
        label: "گزارش املاک مشاوران مستقل",
      },
      {
        hrefKey: "/adminAgencies/independentReportAgent",
        label: "لیست املاک مشاور مستقل",
      },
      {
        hrefKey: "/adminAgencies/independentAgentRequest",
        label: "لیست درخواست ها",
      },
    ],
  },
  {
    hrefKey: "adminOfficialDocuments",
    label: "مدیریت دفتر اسناد رسمی",
    icon: <FileOutlined />,
    children: [
      {
        hrefKey: "/adminOfficialDocuments/register",
        label: "ثبت دفتر اسناد رسمی",
      },
      {
        hrefKey: "/adminOfficialDocuments/list",
        label: "لیست دفتر اسناد رسمی",
      },
    ],
  },
  {
    hrefKey: "citiesBaseInfo",
    label: "اطلاعات شهرها",
    icon: <SettingFilled />,
    children: [
      {
        hrefKey: "/adminBaseInfo/setting",
        label: "تنظیمات شهرها",
      },
      {
        hrefKey: "/adminBaseInfo/locationManagement",
        label: "اطلاعات پایه استان و شهر",
      },
    ],
  },
  {
    hrefKey: "adminCache",
    label: "مدیریت کش",
    icon: <FileImageOutlined />,
    children: [
      {
        hrefKey: "/adminCache/cityLandingCache",
        label: "صفحه اصلی شهرها",
      },
      {
        hrefKey: "/adminCache/bannerInMainPageCache",
        label: "آگهی ها",
      },
      {
        hrefKey: "/adminCache/aboutAreaCache",
        label: "درباره منطقه ها",
      },
      {
        hrefKey: "/adminCache/adminProfileCache",
        label: "پروفایل آژانس ها",
      },
      {
        hrefKey: "/adminCache/agenciesInLocationCache",
        label: "آژانس های برگزیده",
      },
      {
        hrefKey: "/adminCache/stepperCache",
        label: "استپر",
      },
      {
        hrefKey: "/adminCache/agencyListCache",
        label: "آژانس های فعال صفحه اصلی و لینک ها",
      },
    ],
  },
  {
    hrefKey: "adminSms",
    label: "مدیریت پیامک",
    icon: <FaMobileAlt />,
    children: [
      {
        hrefKey: "/adminSms/smsSendPage",
        label: "ارسال پیامک",
      },
      {
        hrefKey: "/adminSms/smsList",
        label: "لیست پیامک",
      },
    ],
  },
  {
    hrefKey: "adminSupport",
    label: "مدیریت پشتیبانی",
    icon: <FileImageOutlined />,
    children: [
      {
        hrefKey: "/adminSupport/deleteDeposit",
        label: "حذف ملک مشاور",
      },
      {
        hrefKey: "/adminSupport/userQuota",
        label: "ثبت سهمیه مشاور",
      },
    ],
  },
  {
    hrefKey: "adminWallet",
    label: "مدیریت کیف پول",
    icon: <FaDollarSign />,
    children: [
      {
        hrefKey: "/adminWallet/chargeWallet",
        label: "شارژ کیف پول",
      },
      {
        hrefKey: "/adminWallet/walletActionList",
        label: "لیست تراکنش های مشاوران",
      },
      {
        hrefKey: "/adminWallet/chargeOfficeWallet",
        label: "شارژ کیف پول آژانس ها",
      },
      {
        hrefKey: "/adminWallet/officeWalletActionList",
        label: "لیست تراکنش های آژانس ها",
      },
    ],
  },
];
