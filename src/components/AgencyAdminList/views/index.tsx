import React from "react";
import { useAgencyAdminList } from "../hooks/useAgencyAdminList";
import { Select, Spin } from "antd";
import { IAgencyAdminListProps } from "../interface";

const { Option } = Select;
const AgencyAdminList: React.FC<IAgencyAdminListProps> = ({
  value,
  onChange,
  disabled,
  register,
  ...rest
}) => {
  const { agencyAdminList, loading } = useAgencyAdminList();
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
      {agencyAdminList.map((agencyAdmin) => (
        <Option value={agencyAdmin.value} key={agencyAdmin.value}>
          {agencyAdmin.label}
        </Option>
      ))}
    </Select>
  );
};

export default AgencyAdminList;
