"use client";

import { AgenciesRegister } from "@/features/adminAgencies/agenciesRegister";

interface IProps {
  params: {
    slug: string[];
  };
}

function page({ params }: IProps) {

  return <AgenciesRegister id={+params.slug[0]} />;
}

export default page;
