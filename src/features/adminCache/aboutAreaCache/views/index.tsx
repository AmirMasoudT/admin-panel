"use client";
import { CheckOutlined } from "@ant-design/icons";
import { Button, Card } from "antd";

const handleAll = () => {
  console.log("all banner cache cleared");
};

const Index = () => {
  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Button
          color="primary"
          variant="filled"
          onClick={handleAll}
          icon={<CheckOutlined />}
        >
          پاک کردن کش کلیه اطلاعات منطقه ها
        </Button>
      </Card>
    </div>
  );
};

export default Index;
