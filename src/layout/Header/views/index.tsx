"use client";
import React from "react";
import SearchBar from "./SearchBar";
import ProfileSection from "./ProfileSection";
import { usePathname } from "next/navigation";
import getTitle from "@/utils/getTitle";

const Header = () => {
  const pathname = usePathname();
  const today = new Date().toLocaleDateString("fa-IR");

  return (
    <div className="flex justify-between px-5 pt-4 pb-20 bg-primary h-[150px] ">
      <div className="flex flex-col min-w-fit text-white">
        <div className="font-bold">{getTitle(pathname)}</div>
        <div>{`امروز ${today}`}</div>
      </div>
      <div className="w-2/3 lg:w-1/2 text-white flex gap-8 justify-between items-center">
        <div className="w-7/12 lg:w-8/12">
          <SearchBar />
        </div>
        <div className="min-w-fit">
          <ProfileSection />
        </div>
      </div>
    </div>
  );
};

export default Header;
