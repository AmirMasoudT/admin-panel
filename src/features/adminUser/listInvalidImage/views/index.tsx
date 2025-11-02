"use client";

import { Button, Card, Image, Space, Table } from "antd";
import type { ColumnsType } from "antd/es/table";

interface DataType {
  key: string;
  name: string;
  agencyName: string;
  phoneNumber: string;
  date: string;
  image: string;
}

const handleApprove = (key: string) => {
  console.log(`Approve user with key: ${key}`);
};
const handleDelete = (key: string) => {
  console.log(`Delete user with key: ${key}`);
};

const preventDefault = (e: Event) => {
  e.preventDefault();
};

const disableScroll = () => {
  document.addEventListener("wheel", preventDefault, { passive: false });
  document.addEventListener("touchmove", preventDefault, { passive: false });
};

const enableScroll = () => {
  document.removeEventListener("wheel", preventDefault);
  document.removeEventListener("touchmove", preventDefault);
};

const onVisibleChange = (visible: boolean) => {
  if (visible) {
    disableScroll();
  } else {
    enableScroll();
  }
};

const dataSource: DataType[] = [
  {
    key: "456664",
    name: "کاربر مهمان",
    agencyName: "نامشخص",
    phoneNumber: "09194849407",
    date: "1403/09/20",
    image:
      "https://delta.ir/Static/images/user/thumbnailImages/1403/9/94569061-a209-4fd3-8a95-0ba85b5bbb3a.jpg",
  },
  {
    key: "456640",
    name: "کاربر مهمان",
    agencyName: "نامشخص",
    phoneNumber: "09140296168",
    date: "1403/09/20",
    image:
      "https://delta.ir/Static/images/user/thumbnailImages/1403/9/a1e7f201-99d8-446b-8055-579cd61b7082.jpg",
  },
  {
    key: "456636",
    name: "فرهاد عباسپور",
    agencyName: "آژانس دلتا 5",
    phoneNumber: "09131883757",
    date: "1403/09/20",
    image:
      "https://delta.ir/Static/images/user/thumbnailImages/1403/9/4007b51e-2af7-417b-9e91-dee4c99bcf00.jpg",
  },
  // ... add the rest of your data here
];

const columns: ColumnsType<DataType> = [
  {
    title: "نام و نام خانوادگی",
    dataIndex: "name",
    key: "name",
    align: "center",
  },
  {
    title: "نام آژانس",
    dataIndex: "agencyName",
    key: "agencyName",
    align: "center",
  },
  {
    title: "تلفن",
    dataIndex: "phoneNumber",
    key: "phoneNumber",
    align: "center",
  },
  {
    title: "تاریخ",
    dataIndex: "date",
    key: "date",
    align: "center",
  },
  {
    title: "عکس",
    dataIndex: "image",
    key: "image",
    render: (image: string) => (
      <Image
        src={image}
        alt="user"
        width={100}
        height={100}
        className="rounded-full"
        preview={{ onVisibleChange: onVisibleChange }}
      />
    ),
    align: "center",
  },
  {
    title: "عملیات",
    key: "operations",
    align: "center",
    render: (record: DataType) => (
      <Space>
        <Button type="primary" onClick={() => handleApprove(record.key)}>
          تایید
        </Button>
        <Button danger onClick={() => handleDelete(record.key)}>
          حذف
        </Button>
      </Space>
    ),
  },
];
const Index = () => {
  return (
    <div className="-translate-y-20 w-full h-fit ">
      <Card>
        <Table
          className="[&_.ant-image-mask]:rounded-full"
          dataSource={dataSource}
          columns={columns}
        />
      </Card>
    </div>
  );
};

export default Index;
