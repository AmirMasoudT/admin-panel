import DnDTags from "@/components/DnDTags/views/DnDTags";
import { useCities } from "../hooks/useCities";
import { ICitiesDnDProp } from "../interface";

const CitiesDnD = ({
  stateId,
  postLoading,
  setPostLoading,
  reset,
}: ICitiesDnDProp) => {
  const { cities, setCities, loading, deleteCityFunc } = useCities(
    stateId,
    postLoading,
    setPostLoading,
    reset
  );
  return (
    stateId && (
      <DnDTags
        itemArray={cities}
        setItemArray={setCities}
        closeHandler={deleteCityFunc}
        buttonText="ذخیره اطلاعات شهرها"
        loading={loading || postLoading}
      />
    )
  );
};

export default CitiesDnD;
