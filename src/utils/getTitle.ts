import { menuData } from "@/layout/SiderMenu/data/menuData";

const getTitle = (currentPath: string) => {
  const pathName =
    "/" + currentPath.split("/")[1] + "/" + currentPath.split("/")[2];
  const currentItem = menuData
    .flatMap((item) => item.children || [])
    .find((child) => child.hrefKey === pathName);
  return currentItem?.label || "پنل مدیریت ادمین";
};

export default getTitle;
