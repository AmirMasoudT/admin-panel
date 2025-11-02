import DnDTags from "@/components/DnDTags/views/DnDTags";
import { useProvinces } from "../hooks/useProvinces";
import { IProvincesDnDProp } from "../interface";

const ProvincesDnD = ({
  postLoading,
  setPostLoading,
  reset,
}: IProvincesDnDProp) => {
  const { provinces, loading, setProvinces, deleteProvinceFunc } = useProvinces(
    postLoading,
    setPostLoading,
    reset
  );
  return (
    <DnDTags
      itemArray={provinces}
      setItemArray={setProvinces}
      closeHandler={deleteProvinceFunc}
      buttonText="ذخیره اطلاعات استان‌ها"
      loading={loading || postLoading}
    />
  );
};

export default ProvincesDnD;
