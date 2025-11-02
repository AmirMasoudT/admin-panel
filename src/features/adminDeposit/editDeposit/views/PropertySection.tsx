import React, { ReactNode } from "react";

interface Props {
  title: string;
  children: ReactNode;
}

function PropertySection({ children, title }: Props) {
  return (
    <div className="w-full flex flex-col gap-3">
      <span className="text-gray-600 text-[18px] font-semibold">{title}</span>
      {children}
    </div>
  );
}

export default PropertySection;
