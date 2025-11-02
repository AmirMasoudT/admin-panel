import { zodResolver } from "@hookform/resolvers/zod";
import { GetProp, message, Upload, UploadFile } from "antd";
import { UploadProps } from "antd/lib";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  FieldErrors,
  SubmitHandler,
  useFieldArray,
  useForm,
  useWatch,
} from "react-hook-form";
import {
  getCustomFields,
  getPropertyDetail,
  postFiles,
  putDepositData,
} from "../helper/controller";
import {
  ICustomFieldsItem,
  IPropertyDetail,
  IRelatedProperty,
  IShowcaseCover,
} from "../interface";
import {
  depositRegisterFormDefaultValues,
  PropertyRegisterSchema,
  registerDepositSchema,
} from "../interface/schema";

type FileType = Parameters<GetProp<UploadProps, "beforeUpload">>[0];

export const useEditDeposit = (depositId: string) => {
  const MAX_FILES = 12;
  // HOOKS
  const [images, setImages] = useState<any>();
  const [imagesLoading, setImagesLoading] = useState<boolean>(false);
  const [customFieldsList, setFields] = useState<any[]>([]);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [customFields, setCustomFields] = useState<ICustomFieldsItem[]>([]);
  const [regionDisplay, setRegionDisplay] = useState<string>("");
  const [latitude, setLatitude] = useState(35.757728);
  const [longitude, setlongitude] = useState(51.40993);
  const [customFieldsLoading, setCustomFieldsLoading] =
    useState<boolean>(false);
  const [isUploading, setIsUploading] = useState(false);
  const [apiErrors, setApiErrors] = useState<any>();
  const [errorsList, setErrorsList] = useState<string[]>([]);
  const [regionLocation, setRegionLocation] = useState<any>();
  const [resetPrice, setResetPrice] = useState<boolean>(false);
  const [propertyDetail, setPropertyDetail] = useState<IPropertyDetail | null>(
    null
  );
  const [propertyDetailLoading, setPropertyDetailLoading] =
    useState<boolean>(false);
  const [putLoading, setPutLoading] = useState<boolean>(false);
  const [putResponse, setPutResponse] = useState<any>();
  const [responseImage, setResponseImage] = useState<IShowcaseCover[]>([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const router = useRouter();
  const relatedPropertiesRef = useRef<HTMLDivElement>(null);
  // FORM
  const {
    setValue,
    formState: { errors },
    handleSubmit,
    control,
    getValues,
    reset,
    register,
  } = useForm<PropertyRegisterSchema>({
    defaultValues: depositRegisterFormDefaultValues,
    mode: "all",
    resolver: zodResolver(registerDepositSchema),
  });

  const { append, remove } = useFieldArray({
    control,
    name: "fieldValues",
  });
  const fullErrors: FieldErrors<
    Extract<PropertyRegisterSchema, { depositCategoryId: "1" }>
  > &
    FieldErrors<Extract<PropertyRegisterSchema, { depositCategoryId: "2" }>> &
    FieldErrors<Extract<PropertyRegisterSchema, { depositCategoryId: "0" }>> =
    errors;

  const categoryID = useWatch({ control, name: "depositCategoryId" });

  const handleRegionChange = (lat: string, long: string) => {
    setLatitude(+lat);
    setlongitude(+long);
  };

  const beforeUploadHandler = (file: any) => {
    const totalFiles = responseImage.length + fileList.length;
    const isImage = file.type.startsWith("image/");

    if (totalFiles >= MAX_FILES) {
      message.error(`شما حداکثر می‌توانید ${MAX_FILES} فایل آپلود کنید.`);
      return Upload.LIST_IGNORE;
    }
    if (!isImage) {
      message.error("فرمت فایل انتخابی صحیح نمیباشد");
    }
    return isImage || Upload.LIST_IGNORE;
  };

  const uploadChangeHandler: UploadProps["onChange"] = async ({
    fileList: newFileList,
  }) => {
    const totalFiles = responseImage?.length + newFileList.length;

    if (totalFiles > MAX_FILES) {
      [0].forEach((step) => {
        message.error("بیش از 12 فایل نمیتوان آپلود کرد.");
      });
      setFileList(newFileList.slice(0, MAX_FILES - responseImage?.length));
    } else {
      setFileList(newFileList);
    }

    if (isUploading) return;

    const allUploaded = newFileList.every((file) => file.status === "done");
    if (allUploaded) {
      setIsUploading(true);
      const formData = new FormData();
      newFileList.forEach((file) => {
        if (file.originFileObj) {
          formData.append("File", file.originFileObj);
        }
      });

      try {
        await postFiles(formData, setImagesLoading, setImages);
      } finally {
        setIsUploading(false);
      }
    }
  };

  const imageDeleteHandler = (id: number) => {
    setResponseImage((prevState: IShowcaseCover[]) =>
      prevState.filter((image: IShowcaseCover) => image.id !== id)
    );
    images &&
      setImages((prevState: number[]) =>
        prevState.filter((image: number) => image !== id)
      );
  };

  const getBase64 = (file: FileType): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });

  const previewHandler = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as FileType);
    }

    setPreviewImage(file.url || (file.preview as string));
    setPreviewOpen(true);
  };

  // HOOKS

  useEffect(() => {
    getPropertyDetail(
      setPropertyDetailLoading,
      setPropertyDetail,
      depositId,
      setValue,
      setLatitude,
      setlongitude,
      setResponseImage,
      setRegionDisplay
    );
  }, []);

  useEffect(() => {
    remove();
  }, [getValues("propertyTypeId")]);

  useEffect(() => {
    let fieldsValue: any[] = [];
    propertyDetail?.customFields.map((item) => {
      let currentField = customFields.find((field) => field.name === item.key);
      let tempObj = {};
      if (currentField?.options && currentField?.options?.length > 0) {
        tempObj = {
          id: currentField?.id,
          optionId: currentField?.options.find(
            (option) => option.text === item.value
          )?.value,
        };
      } else {
        if (item.value) {
          tempObj = {
            id: currentField?.id,
            value: item.value,
          };
        }
      }
      fieldsValue.push(tempObj);
    });

    setValue("fieldValues", fieldsValue, { shouldValidate: true });
  }, [customFields]);

  useEffect(() => {
    getCustomFields(
      getValues("propertyTypeId"),
      getValues("depositCategoryId"),
      setCustomFields,
      setCustomFieldsLoading
    );
  }, [getValues("propertyTypeId"), getValues("depositCategoryId")]);

  useEffect(() => {
    const errors: string[] = [];
    apiErrors &&
      Object.keys(apiErrors).forEach((key) => {
        errors.push(apiErrors[key][0]);
      });
    setErrorsList(errors);
    window && window.scrollTo({ top: 0, behavior: "smooth" });
  }, [apiErrors]);

  useEffect(() => {
    setFields(getValues("fieldValues"));
  }, [getValues("fieldValues")]);

  // SUBMISSION
  const submitHandler: SubmitHandler<PropertyRegisterSchema> = (
    fields: any
  ) => {
    const imagesId: number[] = images ?? [];
    responseImage &&
      responseImage?.forEach((image: IShowcaseCover) => {
        if (imagesId && !imagesId.includes(image.id)) {
          imagesId.push(image.id);
        } else {
          imagesId.push(image.id);
        }
      });
    setImages(imagesId);

    const postData = {
      title: fields.title,
      mainStreet: fields.mainStreet,
      cityId: fields.cityId,
      regionId: fields.regionId === 0 ? null : fields.regionId,
      images: imagesId,
      description: fields.description,
      fieldValues: customFieldsList,
      price: {
        price: categoryID === "1" ? fields.price : fields.rentPrice,
        rentalPrice: categoryID === "1" ? "0" : fields.rentalPrice,
      },
    };
    putDepositData(
      setPutLoading,
      setPutResponse,
      postData,
      depositId,
      setApiErrors,
      router
    );
  };

  return {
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
  };
};
