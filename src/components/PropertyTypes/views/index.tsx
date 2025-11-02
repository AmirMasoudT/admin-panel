import { Select, Spin } from "antd";
import { usePropertyTypes } from "../hooks/usePropertyTypes";
import { IPropertyTypesProp } from "../interface";

const { Option } = Select;
const PropertyTypes: React.FC<IPropertyTypesProp> = ({
  value,
  onChange,
  disabled,
  register,
  ...rest
}) => {
  const { propertyTypes, loading } = usePropertyTypes();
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
      {propertyTypes.map((propertyType) => (
        <Option key={propertyType.value} value={propertyType.value}>
          {propertyType.label}
        </Option>
      ))}
    </Select>
  );
};

export default PropertyTypes;
