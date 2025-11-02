import { Divider } from "antd";
import React from "react";

const PageTitle = ({ title }: { title: string }) => {
  return (
    <Divider
      orientation="left"
      style={{
        borderColor: "var(--primary-delta)",
        fontWeight: "bold",
      }}
    >
      {title}
    </Divider>
  );
};

export default PageTitle;
