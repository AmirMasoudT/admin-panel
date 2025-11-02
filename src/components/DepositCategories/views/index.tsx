import React from "react";
import { useDepositCategories } from "../hooks/useDepositCategories";
import { Select, Spin } from "antd";
import { IDepositCategoriesProps } from "../interface";

const { Option } = Select;
const DepositCategories: React.FC<IDepositCategoriesProps> = ({
  value,
  onChange,
  disabled,
  register,
  ...rest
}) => {
  const { depositCategories, loading } = useDepositCategories();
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
      {...rest}
    >
      {depositCategories.map((depositCategory) => (
        <Option value={depositCategory.value} key={depositCategory.value}>
          {depositCategory.label}
        </Option>
      ))}
    </Select>
  );
};

export default DepositCategories;
