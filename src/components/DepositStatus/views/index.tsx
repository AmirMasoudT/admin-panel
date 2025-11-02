import { Select } from "antd";
import { useDepositStatus } from "../hooks/useDepositStatus";
import { IAGetDepositStatusProp } from "../interface";

const { Option } = Select;
const DepositStatus: React.FC<IAGetDepositStatusProp> = ({
  value,
  onChange,
}) => {
  const { depositStatus, loading } = useDepositStatus();
  return (
    <Select
      value={loading ? null : value}
      onChange={onChange}
      placeholder="انتخاب کنید"
      allowClear
      loading={loading}
    >
      {depositStatus.map((status) => (
        <Option key={status.value} value={status.value}>
          {status.label}
        </Option>
      ))}
    </Select>
  );
};

export default DepositStatus;
