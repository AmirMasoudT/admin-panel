import { Form } from "antd";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  editIndependentAgent,
  getIndependentAgentById,
  insertIndependentAgent,
} from "../helper/controller";
import { IIndependentInsertAgentFormValues } from "../interface";

export const useIndependentInsertAgent = (independentAgentId?: string) => {
  const [insertAgentForm] = Form.useForm();
  const stateId = Form.useWatch("province", insertAgentForm)?.value;
  const cityId = Form.useWatch("city", insertAgentForm)?.value;
  const [loading, setLoading] = useState(false);
  const [infoLoading, setInfoLoading] = useState(true);
  const [imageResponse, setimageResponse] = useState();
  const [imageUploading, setImageUploading] = useState(false);
  const [fileId, setFileId] = useState(0);
  const router = useRouter();
  useEffect(() => {
    independentAgentId &&
      getIndependentAgentById(
        independentAgentId,
        insertAgentForm.setFieldValue,
        setInfoLoading,
        setimageResponse
      );
  }, [independentAgentId]);

  const onAgentFormSubmit = (value: IIndependentInsertAgentFormValues) => {
    if (independentAgentId) {
      const independentEditedInfo = {
        name: value?.name,
        familyName: value?.familyName,
        nickName: value?.nickName,
        cityId: value?.city?.value,
        regionId: value?.region?.value,
        pictureId: fileId,
        email: value?.email,
        disabled: value?.isInactive ?? false,
        createdBy: undefined,
      };
      editIndependentAgent(
        independentAgentId,
        independentEditedInfo,
        setLoading,
        router
      );
    } else {
      const newIndependentAgentInfo = {
        name: value?.name,
        familyName: value?.familyName,
        nickName: value?.nickName,
        email: value?.email,
        phoneNumber: value?.phoneNumber,
        nationalCode: value?.nationalCode,
        cityId: value?.city?.value,
        regionId: value?.region?.value,
        coverId: fileId,
        disabled: value?.isInactive ?? false,
      };
      insertIndependentAgent(
        newIndependentAgentInfo,
        setLoading,
        insertAgentForm.resetFields
      );
    }
  };

  return {
    onAgentFormSubmit,
    setFileId,
    imageResponse,
    imageUploading,
    setImageUploading,
    loading,
    infoLoading,
    insertAgentForm,
    stateId,
    cityId,
  };
};
