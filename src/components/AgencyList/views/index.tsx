"use client";

import { Select, Spin } from "antd";
import { useAgencyList } from "../hooks/useAgencyList";
import { IAgencyNameListItem, IAgencyNameListProps } from "../interface";
import { Option } from "antd/es/mentions";

export default function AgecnyList({
  agencyType,
  value,
  onChange,
  disabled,
  register,
  ...rest
}: IAgencyNameListProps) {
  const { agencyNameList, loading } = useAgencyList(
    agencyType ? String(agencyType) : "",
    onChange
  );
  return (
    <Select
      {...register}
      value={loading ? null : value}
      onChange={onChange}
      placeholder="انتخاب کنید"
      allowClear
      disabled={disabled}
      loading={loading}
      dropdownRender={(menu) => (
        <>{loading ? <Spin className="w-full p-5" /> : menu}</>
      )}
      showSearch
      filterOption={(input: any, option) =>
        (option?.children ?? "").includes(input)
      }
      {...rest}
    >
      {agencyNameList?.data?.map((agencyType: IAgencyNameListItem) => (
        <Option
          value={String(agencyType?.id) as string}
          key={String(agencyType?.id) as string}
        >
          {agencyType?.name}
        </Option>
      ))}
    </Select>
  );
}
