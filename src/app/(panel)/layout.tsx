import Header from "@/layout/Header/views";
import SiderMenu from "@/layout/SiderMenu/views";
import "../globals.css";
import getTitle from "@/utils/getTitle";
import { Metadata } from "next";
import { headers } from "next/headers";
import { Layout } from "antd";
import { Content } from "antd/es/layout/layout";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: getTitle(headers().get("x-current-path") || ""),
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Layout hasSider className="flex flex-row ">
        <SiderMenu />
        <Layout className="flex-1 flex-col bg-slate-200">
          <Header />
          <Content>
            <div className="flex p-5 justify-center">{children}</div>
          </Content>
        </Layout>
      </Layout>
    </>
  );
}
