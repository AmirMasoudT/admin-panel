import { IShowcaseCover } from "@/features/adminDeposit/editDeposit/interface";
import Image from "next/image";
import React from "react";

interface Props {
  image: IShowcaseCover;
}

export default function ImageBox({ image }: Props) {
  return (
    <div className="w-full flex flex-col gap-3">
      <Image src={image?.image} alt={image?.alt} fill />
      <button className="w-full bg-primary-100 text-white py-2 px-3">
        حذف
      </button>
    </div>
  );
}
