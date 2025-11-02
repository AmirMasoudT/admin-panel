"use client";
import { ArrowRightOutlined } from "@ant-design/icons";
import { Button, Flex, Space } from "antd";
import { useState } from "react";

type ButtonType = {
  label: string;
  value: string;
  children?: ButtonType[];
};

type Props = {
  buttons: ButtonType[];
  finalSelected: (value: string | null) => void;
};

const DynamicButtonsList = ({ buttons, finalSelected }: Props) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [expandedStack, setExpandedStack] = useState<ButtonType[][]>([]);

  const handleClick = (button: ButtonType) => {
    setSelected(button.value);
    finalSelected(button.value);
    if (button.children) {
      setExpandedStack((prevStack) =>
        button.children ? [...prevStack, button.children] : prevStack
      );
    }
  };

  const handleBack = () => {
    setSelected(null);
    finalSelected(null);
    setExpandedStack((prevStack) => prevStack.slice(0, -1));
  };

  const currentButtons =
    expandedStack.length > 0
      ? expandedStack[expandedStack.length - 1]
      : buttons;

  return (
    <Space direction="vertical">
      {expandedStack.length > 0 && (
        <Button icon={<ArrowRightOutlined />} onClick={handleBack}>
          بازگشت به مرحله قبل
        </Button>
      )}
      <Flex gap="middle">
        {currentButtons.map((button) => (
          <Button
            key={button.value}
            type={selected === button.value ? "primary" : "default"}
            onClick={() => handleClick(button)}
          >
            {button.label}
          </Button>
        ))}
      </Flex>
    </Space>
  );
};

export default DynamicButtonsList;
