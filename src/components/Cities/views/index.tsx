import { Select, Spin } from "antd";
import { useCities } from "../hooks/useCities";
import { ICitiesProp } from "../interface";

const { Option } = Select;
const Cities: React.FC<ICitiesProp> = ({
  stateId,
  value,
  onChange,
  postLoading,
  register,
  ...rest
}) => {
  const { cities, loading, handleChange } = useCities(
    stateId,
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
      filterOption={(input, option) => (option?.children ?? "").includes(input)}
      showSearch
      loading={loading || postLoading}
      labelInValue
      dropdownRender={(menu) => (
        <>{loading ? <Spin className="w-full p-5" /> : menu}</>
      )}
      {...rest}
    >
      {cities.map((city) => (
        <Option
          key={city.key}
          value={city.value}
          data-lat={city.lat}
          data-long={city.long}
        >
          {city.label}
        </Option>
      ))}
    </Select>
  );
};

export default Cities;
