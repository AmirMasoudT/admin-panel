"use client";

import React, { useEffect, useState } from "react";
import logo from "@/app/assets/logo.png";
import { Layout, Menu } from "antd";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { menuData } from "../data/menuData";

const { Sider } = Layout;

type MenuItem = {
  key: string;
  icon?: React.ReactNode;
  label: React.ReactNode;
  children?: MenuItem[];
};

function generateMenuItems(data: typeof menuData): MenuItem[] {
  return data.map((item) => ({
    key: item.hrefKey,
    icon: item.icon || null,
    label: item.children ? (
      item.label
    ) : (
      <Link href={item.hrefKey}>{item.label}</Link>
    ),
    children: item.children ? generateMenuItems(item.children) : undefined,
  }));
}

const items: MenuItem[] = generateMenuItems(menuData);

const findParentKey = (
  key: string,
  menuItems: MenuItem[],
  parentKey: string | null = null
): string | null => {
  for (const item of menuItems) {
    if (item.key === key) return parentKey;
    if (item.children) {
      const found = findParentKey(key, item.children, item.key);
      if (found) return found;
    }
  }
  return null;
};

const SiderMenu = () => {
  const [collapsed, setCollapsed] = useState(false);

  const currentPath =
    "/" + usePathname().split("/")[1] + "/" + usePathname().split("/")[2];
  const [selectedKeys, setSelectedKeys] = useState<string[]>([currentPath]);
  const [openKeys, setOpenKeys] = useState<string[]>([]);

  const onCollapse = (value: boolean) => {
    setCollapsed(value);
    const parentKey = findParentKey(currentPath, items);
    if (parentKey && !value) {
      setTimeout(() => {
        setOpenKeys([parentKey]);
        const selectedItem = document.querySelector(".ant-menu-item-selected");
        setTimeout(
          () =>
            selectedItem?.scrollIntoView({
              behavior: "smooth",
              block: "center",
            }),
          500
        );
      }, 300);
    }
  };

  useEffect(() => {
    if (currentPath === "/") {
      // Clear open keys and selected keys when navigating to homepage
      setOpenKeys([]);
      setSelectedKeys([]);
    } else {
      // Find the parent key for the current path
      const parentKey = findParentKey(currentPath, items);
      if (parentKey) {
        setOpenKeys([parentKey]);
      }
      setSelectedKeys([currentPath]);
    }
  }, [currentPath]);

  const onOpenChange = (keys: string[]) => {
    const latestOpenKey = keys.find((key) => !openKeys.includes(key));
    if (latestOpenKey) {
      // If we're opening a new submenu, only keep that one open
      setOpenKeys([latestOpenKey]);
    } else {
      // If we're closing the last open submenu, close everything
      setOpenKeys([]);
    }
  };

  const onSelect = ({ key }: { key: string }) => {
    setSelectedKeys([key]);
    const parentKey = findParentKey(key, items);
    if (parentKey) {
      setOpenKeys([parentKey]);
    }
  };

  return (
    <Sider
      width="300"
      reverseArrow
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
      style={{
        overflowY: "scroll",
        height: "100vh",
        position: "sticky",
        top: 0,
        left: 0,
        scrollbarWidth: "thin",
      }}
    >
      <Link href="/">
        <div
          className="demo-logo-vertical flex justify-center p-4 bg-white"
          onClick={() => setOpenKeys([])}
        >
          <Image src={logo} alt="logo" />
        </div>
      </Link>
      <Menu
        openKeys={openKeys}
        selectedKeys={selectedKeys}
        onOpenChange={onOpenChange}
        onSelect={onSelect}
        mode="inline"
        items={items}
      />
    </Sider>
  );
};

export default SiderMenu;
