import { Select, Spin } from "antd";
import { useProvinces } from "../hooks/useProvinces";
import { IProvincesProps } from "../interface";

const { Option } = Select;
const Provinces: React.FC<IProvincesProps> = ({
  value,
  onChange,
  postLoading,
  register,
  ...rest
}) => {
  const { provinces, loading, handleChange } = useProvinces(
    postLoading,
    onChange
  );

  return (
    <Select
      {...register}
      value={loading ? null : value}
      onChange={handleChange}
      placeholder="انتخاب کنید"
      allowClear
      showSearch
      filterOption={(input, option) => (option?.children ?? "").includes(input)}
      loading={loading || postLoading}
      labelInValue
      dropdownRender={(menu) => (
        <>{loading ? <Spin className="w-full p-5" /> : menu}</>
      )}
      {...rest}
    >
      {provinces.map((province) => (
        <Option
          key={province.key}
          value={province.value}
          data-lat={province.lat}
          data-long={province.long}
        >
          {province.label}
        </Option>
      ))}
    </Select>
  );
};

export default Provinces;
