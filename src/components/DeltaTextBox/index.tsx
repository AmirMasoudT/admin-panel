import React from "react";

interface IProps {
  text?: string | number;
  title?: string;
  isFullWidth?: boolean;
  alignCenter?: boolean;
}

export default function DeltaTextBox({
  text,
  title,
  isFullWidth,
  alignCenter,
}: IProps) {
  return (
    <div
      className={`flex items-center gap-1 text-gray-600 text-base ${
        isFullWidth && "w-full"
      } ${alignCenter && "justify-center"}`}
    >
      <span className="font-medium">{title}:</span>
      <span>{text}</span>
    </div>
  );
}
