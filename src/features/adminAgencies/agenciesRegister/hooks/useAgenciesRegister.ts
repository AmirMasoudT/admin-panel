import { Form } from "antd";
import { useEffect, useState } from "react";
import {
  agencyRegister,
  editAgency,
  getAgencyBaseType,
  getAgencyById,
} from "../helper/controller";
import { IOptions } from "@/components/AdminRoles/interface";
import { IShowcaseCover } from "@/features/adminDeposit/editDeposit/interface";
import { IAgencyFormValues, IAgencyRegisterPostData } from "../interface";

export const useAgenciesRegister = (id: number) => {
  const [fileId, setFileId] = useState(0);
  const [fileLoading, setFileLoading] = useState(false);
  const [licenseId, setLicenseId] = useState(0);
  const [licenseIdLoading, setLicenseIdLoading] = useState(false);
  const [errorsList, setErrorsList] = useState<string[]>([]);
  const [registerLoading, setRegisterLoading] = useState(false);
  const [agencyDetailLoading, setAgencyDetailLoading] = useState(false);
  const [baseTypeLoading, setBaseTypeLoading] = useState(false);
  const [baseTypes, setBaseTypes] = useState<IOptions[]>();
  const [imageResponse, setImageResponse] = useState<IShowcaseCover>();
  const [licenseImageResponse, setLicenseImageResponse] =
    useState<IShowcaseCover>();
  const [editLoading, setEditLoading] = useState(false);
  const [times, setTimes] = useState({ createdTime: "", expirationTime: "" });
  const [form] = Form.useForm();
  id && form.validateFields(["city", "region"]);
  const stateId = Form.useWatch("province", form)?.value;
  const cityId = Form.useWatch("city", form)?.value;

  useEffect(() => {
    id !== 0 &&
      getAgencyById(
        setAgencyDetailLoading,
        form.setFieldValue,
        id,
        setImageResponse,
        setLicenseImageResponse,
        setTimes
      );
  }, [id]);

  useEffect(() => {
    getAgencyBaseType("BaseType", setBaseTypeLoading, setBaseTypes);
  }, []);

  useEffect(() => {
    window && window.scrollTo({ top: 0, behavior: "smooth" });
  }, [errorsList]);

  const submitHandler = (values: IAgencyFormValues) => {
    const postData: IAgencyRegisterPostData = {
      licenseHolderName: values.licenseOwnerName ?? "",
      licenseHolderFamily: values.licenseOwnerFamily ?? "",
      licenseHolderNationalCode: values.licenseOwnerNationalCode ?? "",
      licenseHolderPhoneNumber: values.licenseOwnerPhone ?? "",
      licenseNumber: values.agencyLicenseNumber ?? "",
      managerName: values.managerName ?? "",
      managerNickName: values.managerNickName ?? "",
      managerFamily: values.managerFamily ?? "",
      managerNationalCode: values.managerNationalCode ?? "",
      managerPhoneNumber: values.managerPhoneNumber ?? "",
      agencyName: values.agencyName,
      agencyPhone: values.phone,
      agencyAddress: values.agencyAddress ?? "",
      agencyTypeId: values.agencyType,
      cityId: values.city?.value,
      regionId: values.region?.value,
      coverId: fileId,
      licensePictureId: licenseId,
      disabled: values.isInactive,
      agencyPhone2: values.phone2 ?? "",
      agencyPhone3: values.phone3 ?? "",
      transactionManagers: values.managers ?? "",
      about: values.aboutAgency ?? "",
      describtion: values.agencyDescription ?? "",
      isFaviourit: values.isSelected,
    };

    if (id !== 0) {
      const editPostData = {
        ...postData,
        adminId: values.adminName,
      };
      editAgency({
        editFields: editPostData,
        setLoading: setEditLoading,
        setErrorsList,
        id,
      });
    } else agencyRegister(postData, setErrorsList, setRegisterLoading, form);
  };

  return {
    submitHandler,
    form,
    stateId,
    setFileId,
    setFileLoading,
    fileLoading,
    setLicenseId,
    setLicenseIdLoading,
    licenseIdLoading,
    cityId,
    errorsList,
    registerLoading,
    agencyDetailLoading,
    baseTypeLoading,
    baseTypes,
    imageResponse,
    licenseImageResponse,
    editLoading,
    times,
  };
};
