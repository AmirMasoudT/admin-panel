"use client";
import { Select, Spin } from "antd";
import { useChangeStatus } from "../hooks/useChangeStatus";
import { IChangeStatus } from "../interface";
import { Option } from "antd/es/mentions";
import { IOptions } from "@/components/AdminRoles/interface";

export default function index({
  value,
  onChange,
  disabled,
  register,
  ...rest
}: IChangeStatus) {
  const { changeStatus, loading } = useChangeStatus();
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
      {changeStatus.map((agencyType: IOptions) => (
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
