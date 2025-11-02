import { Spin } from "antd";
import React, { ReactNode } from "react";

interface Props {
  icon: ReactNode;
  btnText: string;
  btnAction: () => void;
  iconBackground?: string;
  btnBackground?: string;
  position?: string;
  margin?: string;
  isPending?: boolean;
  fullWidth?: boolean;
}

function DeltaButton({
  btnAction,
  btnText,
  icon,
  btnBackground,
  isPending,
  iconBackground,
  position,
  fullWidth,
}: Props) {
  return (
    <div className={`flex ${position ?? "justify-end"}`}>
      <button
        type="button"
        style={{ backgroundColor: btnBackground ?? "#21BA45" }}
        onClick={btnAction}
        disabled={isPending}
        className={`${
          fullWidth && "w-full"
        } flex items-center gap-3  hover:brightness-90 pl-5 transition text-white rounded`}
      >
        <i
          style={{ backgroundColor: iconBackground ?? "#27ae60" }}
          className={`text-xl px-3 py-2 rounded-r`}
        >
          {isPending ? <Spin /> : icon}
        </i>
        <span className="flex-grow text-center">{btnText}</span>
      </button>
    </div>
  );
}

export default DeltaButton;
