"use client";
import DynamicButtonsList from "@/components/DynamicButtonsList/DynamicButtonsList";
import { CheckOutlined } from "@ant-design/icons";
import { Button, Card, Flex } from "antd";
import { useState } from "react";

type ButtonType = {
  label: string;
  value: string;
  children?: ButtonType[];
};

const buttonData: ButtonType[] = [
  { label: "Option A", value: "a" },
  {
    label: "Option B",
    value: "b",
    children: [
      { label: "Option B1", value: "b1" },
      {
        label: "Option B2",
        value: "b2",
        children: [
          { label: "Option B2-1", value: "b2-1" },
          { label: "Option B2-2", value: "b2-2" },
        ],
      },
    ],
  },
  { label: "Option C", value: "c" },
];

const handleAll = () => {
  console.log("all cache cleared");
};

const handleSelected = (selectedOne: string | null) => {
  console.log("Selected:", selectedOne);
};

const Index = () => {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <DynamicButtonsList buttons={buttonData} finalSelected={setSelected} />
        <Flex gap="middle" className="mt-6">
          <Button
            color="primary"
            variant="outlined"
            onClick={() => handleSelected(selected)}
            icon={<CheckOutlined />}
          >
            پاک کردن کش آژانس های برگزیده شهر
          </Button>
          <Button
            color="primary"
            variant="filled"
            onClick={handleAll}
            icon={<CheckOutlined />}
          >
            پاک کردن کش کلیه آژانس ها
          </Button>
        </Flex>
      </Card>
    </div>
  );
};

export default Index;
