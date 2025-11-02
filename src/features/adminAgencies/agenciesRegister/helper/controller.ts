import { IOptions } from "@/components/AdminRoles/interface";
import { IShowcaseCover } from "@/features/adminDeposit/editDeposit/interface";
import { extractErrorMessages } from "@/utils/extractApiErrors";
import { notificationHandler, successNotification } from "@/utils/notification";
import { Dispatch } from "react";
import {
  IAgencyDeleteProps,
  IAgencyEditProps,
  IAgencyRegisterPostData,
  IBaseTypes,
} from "../interface";
import {
  ADeleteAgency,
  AGetAencyById,
  AGetBaseType,
  APostFile,
  APostRegisterAgency,
  APutEditAgency,
} from "./api";

export async function deleteAgency({
  agencyId,
  setLoading,
  setErrorsList,
}: IAgencyDeleteProps) {
  setLoading(true);
  try {
    const res = await ADeleteAgency(agencyId);
    if (res.status === 200) {
      // redirect to list page
    }
    setLoading(false);
  } catch (error: any) {
    setLoading(false);
  }
}

export async function editAgency({
  editFields,
  setLoading,
  setErrorsList,
  id,
}: IAgencyEditProps) {
  setLoading(true);
  try {
    const res = await APutEditAgency(editFields, id);
    if (res.status === 200) {
      setLoading(true);
      setErrorsList?.([]);
      successNotification("آژانس با موفقیت ویرایش شد");
    }
  } catch (error: any) {
    if (error.status === 400) {
      setErrorsList?.(extractErrorMessages(error.data.data));
    } else {
      notificationHandler(error.status);
    }
    setLoading(false);
  } finally {
    setLoading(false);
  }
}

export async function postFile(
  setFileId: Dispatch<number>,
  setLoading: Dispatch<boolean>,
  file: any
) {
  setLoading(true);
  try {
    const res = await APostFile(file);
    if (res.status === 200) {
      setFileId(res?.data?.data?.[0]);
    }
    setLoading(false);
  } catch (error: any) {
    notificationHandler(error.status);
    setLoading(false);
  }
}

export async function agencyRegister(
  postData: IAgencyRegisterPostData,
  setErrorsList: Dispatch<string[]>,
  setLoading: Dispatch<boolean>,
  form: any
) {
  setLoading(true);
  try {
    const res = await APostRegisterAgency(postData);
    if (res.status === 200) {
      form.resetFields();
      setLoading(true);
      setErrorsList([]);
      successNotification("آژانس با موفقیت ثبت شد");
    }
  } catch (error: any) {
    if (error.status === 400) {
      setErrorsList?.(extractErrorMessages(error.data.data));
    } else {
      notificationHandler(error.status);
    }
    setLoading(false);
  } finally {
    setLoading(false);
  }
}

export async function getAgencyById(
  setLoading: Dispatch<boolean>,
  setFieldValue: any,
  id: number,
  setImageResponse: Dispatch<IShowcaseCover>,
  setLicenseImageResponse: Dispatch<IShowcaseCover>,
  setTimes: Dispatch<{ createdTime: string; expirationTime: string }>
) {
  setLoading(true);
  try {
    const res = await AGetAencyById(id);
    if (res.status === 200) {
      setTimes({
        createdTime: res?.data?.data?.createdTime,
        expirationTime: res?.data?.data?.expirationTime,
      });
      setImageResponse(res?.data?.data?.cover);
      setLicenseImageResponse(res?.data?.data?.licenseCover);
      setFieldValue("agencyName", res?.data?.data?.name);
      setFieldValue("region", { value: String(res?.data?.data?.regionId) });
      setFieldValue("city", { value: String(res?.data?.data?.cityId) });
      setFieldValue("province", { value: String(res?.data?.data?.stateId) });
      setFieldValue("licenseOwnerName", res?.data?.data?.licenseHolderName);
      setFieldValue("licenseOwnerFamily", res?.data?.data?.licenseHolderFamily);
      setFieldValue(
        "licenseOwnerNationalCode",
        res?.data?.data?.licenseHolderNationalCode
      );
      setFieldValue(
        "licenseOwnerPhone",
        res?.data?.data?.licenseHolderPhoneNumber
      );
      setFieldValue("agencyLicenseNumber", res?.data?.data?.licenseNumber);
      setFieldValue("managerName", res?.data?.data?.manager?.name);
      setFieldValue("managerNickName", res?.data?.data?.manager?.nickName);
      setFieldValue("managerFamily", res?.data?.data?.manager?.famliy);
      setFieldValue(
        "managerNationalCode",
        res?.data?.data?.manager?.nationalCode
      );
      setFieldValue(
        "managerPhoneNumber",
        res?.data?.data?.manager?.phoneNumber
      );
      setFieldValue("agencyPhone", res?.data?.data?.phone);
      setFieldValue("agencyAddress", res?.data?.data?.address);
      setFieldValue("cityId", res?.data?.data?.cityId);
      setFieldValue("regionId", res?.data?.data?.regionId);
      setFieldValue("agencyLicenseImage", res?.data?.data?.licenseCover?.image);
      setFieldValue("agencyLogoImage", res?.data?.data?.cover?.image);
      setFieldValue("licensePictureId", res?.data?.data?.licenseCoverId);
      setFieldValue("isInactive", res?.data?.data?.disabled);
      setFieldValue("phone", res?.data?.data?.phone);
      setFieldValue("agencyPhone2", res?.data?.data?.phone2);
      setFieldValue(
        "agencyDepositStatus",
        res?.data?.data?.agencyPropertyStatusId
      );
      setFieldValue("agencyPhone3", res?.data?.data?.phone3);
      setFieldValue("managers", res?.data?.data?.transactionManagers);
      setFieldValue("aboutAgency", res?.data?.data?.about);
      setFieldValue("agencyDescription", res?.data?.data?.description);
      setFieldValue("adminName", String(res?.data?.data?.adminId));
      setFieldValue("isSelected", res?.data?.data?.isFavorite);
    }
  } catch (error: any) {
    notificationHandler(error.status);
    setLoading(false);
  } finally {
    setLoading(false);
  }
}

export async function getAgencyBaseType(
  link: string,
  setLoading: Dispatch<boolean>,
  setData: Dispatch<IOptions[]>
) {
  setLoading(true);
  try {
    const res = await AGetBaseType(link);
    const tempArray: IOptions[] = [];
    if (res.status === 200) {
      res?.data?.data?.forEach((baseType: IBaseTypes) => {
        tempArray.push({ label: baseType.value, value: baseType.id });
      });
    }
    setData(tempArray);
  } catch (error: any) {
    notificationHandler(error.status);
  } finally {
    setLoading(false);
  }
}
