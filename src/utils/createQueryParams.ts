export function createQueryParams(
  params: Record<string, any>
): URLSearchParams {
  const validParams = Object.fromEntries(
    Object.entries(params).filter(
      ([_, value]) =>
        value !== null &&
        value !== undefined &&
        // value !== "0" &&
        // value !== 0 &&
        value !== "" &&
        !String(value).includes("undefined") &&
        !String(value).includes("NaN")
    )
  );
  const queryParams = new URLSearchParams(
    Object.entries(validParams).map(([key, value]) => [key, String(value)])
  );

  return queryParams;
}
