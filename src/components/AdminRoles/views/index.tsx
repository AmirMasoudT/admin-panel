import { Select } from "antd";
import { useRoles } from "../hooks/useRoles";
import { IRolesProp } from "../interface";

const { Option } = Select;
const AdminRoles: React.FC<IRolesProp> = ({ value, onChange }) => {
  const { roles, loading } = useRoles();
  return (
    <Select
      value={loading ? null : value}
      onChange={onChange}
      placeholder="انتخاب کنید"
      allowClear
      loading={loading}
    >
      {roles.map((role) => (
        <Option key={role.value} value={role.value}>
          {role.label}
        </Option>
      ))}
    </Select>
  );
};

export default AdminRoles;
