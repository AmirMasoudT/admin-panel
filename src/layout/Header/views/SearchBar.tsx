"use client";
import { GetProps, Input } from "antd";

type SearchProps = GetProps<typeof Input.Search>;
const { Search } = Input;
const onSearch: SearchProps["onSearch"] = (value, _e, info) =>
  console.log(info?.source, value);

const SearchBar = () => {
  return (
    <Search
      className="w-full"
      allowClear
      placeholder="جستجو کنید"
      onSearch={onSearch}
    />
  );
};

export default SearchBar;
