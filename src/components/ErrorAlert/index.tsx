import { Alert } from "antd";
import React from "react";

interface Props {
  title?: string;
  errorsList: string[];
  type: "success" | "info" | "warning" | "error";
  showIcon?: boolean;
}

export default function ErrorAlert({
  errorsList,
  type,
  showIcon,
  title,
}: Props) {
  return (
    <div className="w-full mb-4">
      <Alert
        message={title ?? false}
        description={
          <ul className="w-full flex flex-col flex-wrap gap-3">
            {errorsList.map((error: string, index: number) => {
              if (index < 5) {
                return (
                  <li
                    key={index.toString()}
                    className="text-sm text-gray-600 font-DanaFanumRegular"
                  >
                    <span className="ml-1">{error}</span>
                  </li>
                );
              } else {
                return null;
              }
            })}
          </ul>
        }
        type={type}
        showIcon={showIcon ?? false}
      />
    </div>
  );
}
