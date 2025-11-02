import React, { ReactNode } from "react";

interface Props {
  icon: ReactNode;
  text: string;
}

function AddPropertAttentionBox({ icon, text }: Props) {
  return (
    <div className="w-full rounded-md border bg-gray-50 text-gray-600 text-[12px] font-semibold flex flex-col gap-3 items-center p-4">
      {icon}
      <p className="leading-7 text-center">{text}</p>
    </div>
  );
}

export default AddPropertAttentionBox;
