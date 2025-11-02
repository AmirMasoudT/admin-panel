import { ThemeConfig } from "antd";

export const maxWidthScreen = "mx-auto max-w-5xl";
export const contentBoxPx = " px-3 xl:px-0";
export const contentBoxPy = "py-8";

const theme: ThemeConfig = {
  token: {
    fontFamily: "DanaFanumRegular",
    colorPrimary: "#e4002b",
  },
  components: {
    Layout: {
      siderBg: "#ffff",
      triggerBg: "var(--primary-delta)",
    },
  },
};

export default theme;
