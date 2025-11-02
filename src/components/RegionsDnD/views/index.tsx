import DnDTags from "@/components/DnDTags/views/DnDTags";
import { useRegions } from "../hooks/useRegions";
import { IRegionsDnDProp } from "../interface";

const RegionsDnD = ({
  cityId,
  postLoading,
  setPostLoading,
  reset,
}: IRegionsDnDProp) => {
  const { regions, setRegions, loading, deleteRegionFunc } = useRegions(
    cityId,
    postLoading,
    setPostLoading,
    reset
  );
  return (
    cityId && (
      <DnDTags
        itemArray={regions}
        setItemArray={setRegions}
        closeHandler={deleteRegionFunc}
        buttonText="ذخیره اطلاعات مناطق"
        loading={loading || postLoading}
      />
    )
  );
};

export default RegionsDnD;
