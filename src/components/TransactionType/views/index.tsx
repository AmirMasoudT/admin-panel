import React from "react";
import { ITransactionTypesItem, ITransactionTypesProps } from "../interface";
import { useTransactionType } from "../hooks/useTransactionType";
import { Select, Spin } from "antd";
import { Option } from "antd/es/mentions";

export default function index({
  agencyType,
  value,
  onChange,
  disabled,
  register,
  ...rest
}: ITransactionTypesProps) {
  const { loading, transactionTypes } = useTransactionType();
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
      {transactionTypes?.data?.map((agencyType: ITransactionTypesItem) => (
        <Option
          value={String(agencyType?.id) as string}
          key={String(agencyType?.id) as string}
        >
          {agencyType?.value}
        </Option>
      ))}
    </Select>
  );
}
