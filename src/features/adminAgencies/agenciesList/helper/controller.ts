import { createQueryParams } from "@/utils/createQueryParams";
import { IGetAgenciesListProps } from "../interface";
import { AGetAgenciesList } from "./api";

export async function getAgenciesList({
  setData,
  setLoading,
  setAgenciesListResponse,
  ...params
}: IGetAgenciesListProps) {
  setLoading?.(true);
  //   create query search for apply filter on api
  const querySearchParams = createQueryParams(params);

  try {
    const res = await AGetAgenciesList(
      querySearchParams.toString() ? "?" + querySearchParams : ""
    );
    if (res.status === 200) {
      // if connection -> successful
      // convert res to table data format and set in "setData"
      // setAgenciesListResponse(res.data);
      setAgenciesListResponse(res.data);
      setData(res.data.data.items);
    }
    setLoading?.(false);
  } catch (error: any) {
    setLoading?.(false);
    // show error with notification or alert
  } finally {
    setLoading?.(false);
  }
}
