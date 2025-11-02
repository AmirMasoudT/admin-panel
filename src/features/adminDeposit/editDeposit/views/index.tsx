"use client";

import Cities from "@/components/Cities/views";
import DepositCategories from "@/components/DepositCategories/views";
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage";
import InputContent from "@/components/InputContent";
import NumberInput from "@/components/NumbericInput";
import PropertyTypes from "@/components/PropertyTypes/views";
import Provinces from "@/components/Provinces/views";
import Regions from "@/components/Regions/views";
import { EditOutlined } from "@ant-design/icons";
import {
  Alert,
  Image as AntdImage,
  Button,
  Card,
  Col,
  Divider,
  Input,
  Row,
  Skeleton,
  Spin,
  Upload,
} from "antd";
import TextArea from "antd/es/input/TextArea";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEditDeposit } from "../hooks/useEditDeposit";
import {
  ICustomFieldsItem,
  IRelatedProperty,
  IShowcaseCover,
} from "../interface";
import { depositRegisterFormDefaultValues } from "../interface/schema";
import CustomFiledInput from "./CustomFiledInput";
import PropertySection from "./PropertySection";
import RelatedProperty from "./RelatedProperty";

const GetLocationAdmin = dynamic(
  () => import("@/components/Map/GetLocationAdmin"),
  {
    ssr: false,
    loading: () => (
      <Spin tip="در حال بارگذاری نقشه ..." size="large">
        <div className="w-full h-96 mb-6"></div>
      </Spin>
    ),
  }
);

interface Props {
  depositId?: string;
}

function index({ depositId }: Props) {
  const {
    latitude,
    longitude,
    setValue,
    handleSubmit,
    getValues,
    categoryID,
    fullErrors,
    submitHandler,
    reset,
    setRegionDisplay,
    handleRegionChange,
    customFields,
    customFieldsLoading,
    append,
    uploadChangeHandler,
    previewHandler,
    fileList,
    beforeUploadHandler,
    errorsList,
    setRegionLocation,
    resetPrice,
    register,
    propertyDetailLoading,
    propertyDetail,
    putLoading,
    responseImage,
    imageDeleteHandler,
    previewOpen,
    setPreviewOpen,
    previewImage,
    setPreviewImage,
    relatedPropertiesRef,
  } = useEditDeposit(depositId as string);
  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card
        className={`${propertyDetailLoading ? "h-[calc(100vh-8rem)]" : ""}`}
      >
        {errorsList.length > 0 && (
          <Alert
            message={propertyDetail ? "خطا در ویرایش ملک" : "خطا در ثبت ملک"}
            type="error"
            showIcon
            className="mb-7"
            description={
              errorsList &&
              errorsList.map((error: string) => (
                <p className="text-[16px] mb-2">{error}</p>
              ))
            }
          />
        )}

        {propertyDetailLoading ? (
          <Row gutter={[24, 48]}>
            {[...Array(30)].map((e, i) => (
              <Col span={8} key={i}>
                <Skeleton.Input size="small" block active />
              </Col>
            ))}
          </Row>
        ) : (
          <>
            {propertyDetail && propertyDetail.relatedProperties?.length > 0 && (
              <Alert
                className="mb-3 cursor-pointer"
                onClick={() => {
                  relatedPropertiesRef.current?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                message={`مشابه این ملک ${propertyDetail.relatedProperties?.length} ملک دیگر وجود دارد. (برای مشاهده ملک های مشابه اینجا کلیک کنید)`}
                type="warning"
                showIcon
              />
            )}
            <form
              onSubmit={handleSubmit(submitHandler)}
              className="w-full flex col-span-2 flex-col gap-3"
            >
              <PropertySection title="مشخصات آگهی دهنده">
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
                  <InputContent htmlFor="userName" labelText="نام آگهی دهنده">
                    <Input
                      disabled
                      value={getValues("userName") || undefined}
                      {...register("userName")}
                      onChange={(e: any) => {
                        setValue("userName", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                    />
                    {fullErrors.userName && (
                      <ErrorMessage
                        err={fullErrors.userName.message as string}
                      />
                    )}
                  </InputContent>
                  <InputContent
                    htmlFor="userNationalCode"
                    labelText="کد‌ ملی آگهی دهنده"
                  >
                    <Input
                      disabled
                      value={getValues("nationalCode") || undefined}
                      {...register("nationalCode")}
                      onChange={(e: any) => {
                        setValue("nationalCode", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                    />
                    {fullErrors.nationalCode && (
                      <ErrorMessage
                        err={fullErrors.nationalCode.message as string}
                      />
                    )}
                  </InputContent>
                </div>
              </PropertySection>
              <PropertySection title="مشخصات آگهی">
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 items-start gap-3">
                  <div className="w-full flex flex-col gap-1">
                    <InputContent labelText="نوع معامله" htmlFor="categoryType">
                      <DepositCategories
                        disabled
                        value={getValues("depositCategoryId")}
                        onChange={(value: any) => {
                          setRegionDisplay("");
                          setValue("depositCategoryId", value, {
                            shouldValidate: true,
                          });
                          reset({
                            ...depositRegisterFormDefaultValues,
                            depositCategoryId: value,
                            userName: getValues("userName"),
                            nationalCode: getValues("nationalCode"),
                          });
                        }}
                        register={register("depositCategoryId")}
                      />
                      {fullErrors.depositCategoryId && (
                        <ErrorMessage
                          err={fullErrors.depositCategoryId.message as string}
                        />
                      )}
                    </InputContent>
                  </div>
                  <div className="w-full flex flex-col gap-1">
                    <InputContent labelText="نوع ملک" htmlFor="categoryType">
                      <PropertyTypes
                        disabled
                        value={getValues("propertyTypeId")}
                        onChange={(value: any) => {
                          setValue("propertyTypeId", value, {
                            shouldValidate: true,
                          });
                        }}
                        register={register("propertyTypeId")}
                      />
                      {fullErrors.propertyTypeId && (
                        <ErrorMessage
                          err={fullErrors.propertyTypeId.message as string}
                        />
                      )}
                    </InputContent>
                  </div>
                </div>
              </PropertySection>
              <PropertySection title="مشخصات اصلی ملک">
                <div className="w-full grid grid-cols-1 gap-3">
                  <InputContent htmlFor="adTitle" labelText="عنوان آگهی">
                    <Input
                      {...register("title")}
                      value={getValues("title") || undefined}
                      onChange={(e: any) => {
                        setValue("title", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                    />
                    {fullErrors.title && (
                      <ErrorMessage err={fullErrors.title.message as string} />
                    )}
                  </InputContent>

                  <div className="w-full grid grid-cols-3 gap-3">
                    <InputContent htmlFor="provinceId" labelText="استان">
                      <Provinces
                        register={register("provinceId")}
                        onChange={(value: any) => {
                          setValue("provinceId", value, {
                            shouldValidate: true,
                          });
                        }}
                        value={getValues("provinceId")}
                        // onClear={() => {
                        //   setValue("provinceId", "", {
                        //     shouldValidate: true,
                        //   });

                        //   setValue("cityId", "", {
                        //     shouldValidate: true,
                        //   });

                        //   setValue("regionId", "", {
                        //     shouldValidate: true,
                        //   });
                        // }}
                      />
                      {/* <Select
                    filterOption={(input, option) =>
                      (option?.label ?? "").includes(input)
                    }
                    showSearch
                    {...register("regionId")}
                    value={regionDisplay || undefined}
                    options={regions}
                    onChange={(_value: any, option: any) => {
                      console.log(option);
                      handleRegionChange(option.value);
                      setRegionDisplay(option.label);
                      setValue("regionId", option.id, {
                        shouldValidate: true,
                      });
                    }}
                  /> */}
                      {fullErrors.regionId && (
                        <ErrorMessage
                          err={fullErrors.regionId.message as string}
                        />
                      )}
                    </InputContent>
                    <InputContent htmlFor="cityId" labelText="شهر">
                      <Cities
                        register={register("cityId")}
                        stateId={getValues("provinceId")?.value || ""}
                        value={getValues("cityId")}
                        onChange={(value: any) => {
                          setValue("cityId", value, {
                            shouldValidate: true,
                          });
                        }}
                        // onClear={() => {
                        //   setValue("cityId", "", {
                        //     shouldValidate: true,
                        //   });
                        //   setValue("regionId", "", {
                        //     shouldValidate: true,
                        //   });
                        // }}
                      />
                      {/* <Select
                    filterOption={(input, option) =>
                      (option?.label ?? "").includes(input)
                    }
                    showSearch
                    {...register("regionId")}
                    value={regionDisplay || undefined}
                    options={regions}
                    onChange={(_value: any, option: any) => {
                      console.log(option);
                      handleRegionChange(option.value);
                      setRegionDisplay(option.label);
                      setValue("regionId", option.id, {
                        shouldValidate: true,
                      });
                    }}
                  /> */}
                      {fullErrors.regionId && (
                        <ErrorMessage
                          err={fullErrors.regionId.message as string}
                        />
                      )}
                    </InputContent>
                    <InputContent htmlFor="regionId" labelText="محله">
                      <Regions
                        register={register("regionId")}
                        cityId={getValues("cityId")?.value || ""}
                        value={getValues("regionId")}
                        onChange={(value: any) => {
                          setValue("regionId", value, {
                            shouldValidate: true,
                          });
                          handleRegionChange(value?.lat, value?.long);
                        }}
                        // onClear={() => {
                        //   setValue("regionId", "", {
                        //     shouldValidate: true,
                        //   });
                        // }}
                      />
                      {/* <Select
                    filterOption={(input, option) =>
                      (option?.label ?? "").includes(input)
                    }
                    showSearch
                    {...register("regionId")}
                    value={regionDisplay || undefined}
                    options={regions}
                    onChange={(_value: any, option: any) => {
                      console.log(option);
                      handleRegionChange(option.value);
                      setRegionDisplay(option.label);
                      setValue("regionId", option.id, {
                        shouldValidate: true,
                      });
                    }}
                  /> */}
                      {fullErrors.regionId && (
                        <ErrorMessage
                          err={fullErrors.regionId.message as string}
                        />
                      )}
                    </InputContent>
                  </div>

                  <InputContent
                    htmlFor="adMainStreet"
                    labelText="خیابان اصلی یا کوچه (حداکثر 30 حرف)"
                  >
                    <Input
                      maxLength={30}
                      {...register("mainStreet")}
                      value={getValues("mainStreet") || undefined}
                      onChange={(e: any) => {
                        setValue("mainStreet", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                    />
                    {fullErrors.mainStreet && (
                      <ErrorMessage
                        err={fullErrors.mainStreet.message as string}
                      />
                    )}
                  </InputContent>
                  {categoryID === "1" && (
                    <InputContent htmlFor="adPrice" labelText="قیمت">
                      <NumberInput
                        fieldName="price"
                        id="propertyPrice"
                        placeholder=""
                        value={getValues("price") || undefined}
                        resetFlag={resetPrice}
                        setValue={setValue}
                        suffix={"تومان"}
                      />

                      {fullErrors.price && (
                        <ErrorMessage
                          err={fullErrors.price.message as string}
                        />
                      )}
                    </InputContent>
                  )}
                  {categoryID === "2" && (
                    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-3">
                      <InputContent labelText="ودیعه" htmlFor="adRentPrice">
                        <NumberInput
                          fieldName="rentPrice"
                          id="rentPrice"
                          placeholder="ودیعه"
                          value={getValues("rentPrice") || undefined}
                          resetFlag={resetPrice}
                          setValue={setValue}
                          suffix={"تومان"}
                        />
                        {fullErrors.rentPrice && (
                          <ErrorMessage
                            err={fullErrors.rentPrice.message as string}
                          />
                        )}
                      </InputContent>
                      <InputContent htmlFor="adRentalPrice" labelText="اجاره">
                        <NumberInput
                          fieldName="rentalPrice"
                          id="rentalPrice"
                          value={getValues("rentalPrice") || undefined}
                          placeholder="اجاره"
                          resetFlag={resetPrice}
                          setValue={setValue}
                          suffix={"تومان"}
                        />
                        {fullErrors.rentalPrice && (
                          <ErrorMessage
                            err={fullErrors.rentalPrice.message as string}
                          />
                        )}
                      </InputContent>
                    </div>
                  )}
                  <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-3 items-start">
                    {customFieldsLoading ? (
                      <Skeleton active />
                    ) : (
                      customFields?.map((customField: ICustomFieldsItem) => {
                        return (
                          <CustomFiledInput
                            key={customField.id}
                            getValues={getValues}
                            append={append}
                            setValue={setValue}
                            customField={customField}
                          />
                        );
                      })
                    )}
                  </div>
                </div>
              </PropertySection>
              <PropertySection title="ثبت موقعیت ملک روی نقشه (اختیاری)">
                <div className="w-full flex flex-col gap-3">
                  <div className="w-full h-[300px] bg-gray-200">
                    {latitude !== undefined && longitude !== undefined && (
                      <GetLocationAdmin
                        setPlaceLocation={setRegionLocation}
                        latitude={latitude || 35.69980402291374}
                        longitude={longitude || 51.338039589378404}
                        zoom={15}
                      />
                    )}
                  </div>
                </div>
              </PropertySection>
              <PropertySection title="توضیحات تکمیلی">
                <div className="w-full flex flex-col gap-1">
                  <TextArea
                    rows={4}
                    placeholder="سایر توضیحات و امکانات"
                    value={getValues("description") || undefined}
                    onChange={(e: any) => {
                      setValue("description", e.target.value, {
                        shouldValidate: true,
                      });
                    }}
                  />
                </div>
              </PropertySection>
              <PropertySection title="عکس های ملک:">
                <div className="w-full p-3 rounded-md border border-[#C9BA9B] bg-[#FFFAF3] text-gray-600 flex flex-col gap-3 text-[13px]">
                  <span className="text-primary-100 font-semibold">توجه:</span>
                  <ul className="w-full flex flex-col gap-2 pt-0 list-decimal p-3">
                    <li>
                      استفاده از{" "}
                      <span className="text-primary-100">
                        عکس های تکراری، نامتعارف و غیر مرتبط، لوگوی آژانس یا
                        سایت های متفرقه
                      </span>{" "}
                      باعث عدم تایید ملک می شود.
                    </li>
                    <li>
                      جهت دیده شدن بیشتر آگهی، توصیه می شود ملک خود را با حداقل
                      یک عکس و ترجیحا از نما ثبت نمایید.
                    </li>
                    <li>
                      تعداد تصاویر مجاز 12 عکس بوده و حجم تصاویر ارسالی نباید
                      بیشتر از 10 مگابایت باشد.
                    </li>
                    <li>برای انتخاب عکس اصلی روی تصویر مورد نظر کلیک کنید.</li>
                  </ul>
                </div>
              </PropertySection>
              {responseImage && responseImage?.length > 0 && (
                <PropertySection title="تصاویر ملک">
                  <div className="w-full grid grid-cols-2 min-h-[200px] md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 p-1 gap-3">
                    {responseImage?.map((image: IShowcaseCover) => {
                      return (
                        <div
                          className="w-full flex flex-col items-center gap-1"
                          key={image?.id.toString()}
                        >
                          <div className="w-full h-[120px] border overflow-hidden rounded-md flex items-center justify-center">
                            <Image
                              loading="lazy"
                              src={image?.image}
                              alt={image?.alt}
                              width={100}
                              height={100}
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => imageDeleteHandler(image.id)}
                            className="w-full flex items-center justify-center py-2 text-sm font-DanaFanumMedium text-white bg-primary-100 hover:brightness-95 transition rounded-md"
                          >
                            حذف
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </PropertySection>
              )}
              <PropertySection title="بارگذاری تصاویر ملک">
                <Upload
                  style={{ width: "200px" }}
                  multiple={true}
                  beforeUpload={beforeUploadHandler}
                  listType="picture-card"
                  fileList={fileList}
                  onChange={uploadChangeHandler}
                  onPreview={previewHandler}
                >
                  {fileList.length < 12 && (
                    <span className="w-full text-[13px] flex items-center h-auto justify-center">
                      انتخاب تصویر
                    </span>
                  )}
                </Upload>
                {previewImage && (
                  <AntdImage
                    wrapperStyle={{ display: "none" }}
                    preview={{
                      visible: previewOpen,
                      onVisibleChange: (visible) => setPreviewOpen(visible),
                      afterOpenChange: (visible) =>
                        !visible && setPreviewImage(""),
                    }}
                    src={previewImage}
                  />
                )}
              </PropertySection>
              <div className="text-end">
                <Button
                  loading={putLoading}
                  type="primary"
                  size="large"
                  icon={<EditOutlined />}
                  htmlType="submit"
                >
                  ویرایش نهایی ملک
                </Button>
              </div>
            </form>
            {propertyDetail && propertyDetail.relatedProperties?.length > 0 && (
              <>
                <div ref={relatedPropertiesRef}>
                  <Divider>نمایش املاک تکراری</Divider>
                </div>
                <div className="w-full grid grid-cols-5 gap-3">
                  {propertyDetail?.relatedProperties.map(
                    (relatedProperty: IRelatedProperty) => (
                      <RelatedProperty relatedProperty={relatedProperty} />
                    )
                  )}
                </div>
              </>
            )}
          </>
        )}
      </Card>
    </div>
  );
}

export default index;
