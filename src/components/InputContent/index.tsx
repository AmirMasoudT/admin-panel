import React, { ReactNode } from "react";

interface Props {
  labelText: string;
  htmlFor: string;
  children: ReactNode;
}

function InputContent({ children, htmlFor, labelText }: Props) {
  return (
    <div className="w-full flex flex-col gap-1">
      <label htmlFor={htmlFor} className="text-gray-600 text-sm">
        {labelText}
      </label>
      {children}
    </div>
  );
}

export default InputContent;
