"use client";
import { Card } from "antd";
// import AreaInfo from "./AreaInfo";
import CityInfo from "./CityInfo";
import CoastalCities from "./CoastalCities";
import MainCities from "./MainCities";
import PriceSetting from "./PriceSetting";
import ProvinceInfo from "./ProvinceInfo";
import RegionInfo from "./RegionInfo";
import SideCities from "./SideCities";
import SpecialRegion from "./SpecialRegion";

const Index = () => {
  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <ProvinceInfo />
        <CityInfo />
        <MainCities />
        <SideCities />
        {/* <AreaInfo /> */}
        <CoastalCities />
        <RegionInfo />
        <SpecialRegion />
        <PriceSetting />
      </Card>
    </div>
  );
};

export default Index;
