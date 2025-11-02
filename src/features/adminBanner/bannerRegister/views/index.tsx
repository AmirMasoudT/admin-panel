import { FileOutlined, LinkOutlined } from "@ant-design/icons";
import { Button, Card, Flex } from "antd";
import Link from "next/link";

const Index = () => {
  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Flex vertical gap="middle">
          <div className="w-full py-4 px-6 bg-[#eef6ff] text-[#3079b4] border border-[#3079b4] rounded-sm font-bold">
            کاربر گرامی، برای ثبت آگهی ابتدا نوع آگهی را مشخص کنید.
          </div>
          <Flex gap="small">
            <Link href="/adminBanner/register/0">
              <Button size="large" icon={<FileOutlined />}>
                آگهی متنی
              </Button>
            </Link>
            <Link href="/adminBanner/register/1">
              <Button size="large" icon={<LinkOutlined />}>
                آگهی لینکی
              </Button>
            </Link>
          </Flex>
        </Flex>
      </Card>
    </div>
  );
};

export default Index;
