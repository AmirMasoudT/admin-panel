"use client";

import { Select, Spin } from "antd";
import { useAgencyType } from "../hooks/useAgencyType";
import { IAgencyTypesProps } from "../interface";
import { Option } from "antd/lib/mentions";
import { IOptions } from "@/components/AdminRoles/interface";

export default function index({
  value,
  onChange,
  disabled,
  register,
  ...rest
}: IAgencyTypesProps) {
  const { agencyTypes, loading } = useAgencyType();
  return (
    <Select
      {...register}
      value={loading ? null : value}
      onChange={onChange}
      placeholder="انتخاب کنید"
      allowClear
      disabled={disabled}
      loading={loading}
      showSearch
      filterOption={(input: any, option) =>
        (option?.children ?? "").includes(input)
      }
      dropdownRender={(menu) => (
        <>{loading ? <Spin className="w-full p-5" /> : menu}</>
      )}
      {...rest}
    >
      {agencyTypes.map((agencyType: IOptions) => (
        <Option
          value={agencyType?.value as string}
          key={agencyType?.value as string}
        >
          {agencyType.label}
        </Option>
      ))}
    </Select>
  );
}
