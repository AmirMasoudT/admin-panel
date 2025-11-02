import { Select, Spin } from "antd";
import { useRegions } from "../hooks/useRegions";
import { IRegionsProp } from "../interface";

const { Option } = Select;
const Regions: React.FC<IRegionsProp> = ({
  cityId,
  value,
  onChange,
  postLoading,
  register,
  ...rest
}) => {
  const { regions, loading, handleChange } = useRegions(
    cityId,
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
      {regions.map((region) => (
        <Option
          key={region.key}
          value={region.value}
          data-lat={region.lat}
          data-long={region.long}
        >
          {region.label}
        </Option>
      ))}
    </Select>
  );
};

export default Regions;
