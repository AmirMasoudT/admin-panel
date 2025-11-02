import { postFile } from "@/features/adminAgencies/agenciesRegister/helper/controller";
import { IShowcaseCover } from "@/features/adminDeposit/editDeposit/interface";
import { PlusOutlined } from "@ant-design/icons";
import type { GetProp, UploadFile, UploadProps } from "antd";
import { Image, message, Upload } from "antd";
import { Dispatch, useEffect, useState } from "react";

type FileType = Parameters<GetProp<UploadProps, "beforeUpload">>[0];

const getBase64 = (file: FileType): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

interface ImageUploadProps {
  setFileId?: Dispatch<number>;
  onChange?: (fileList: UploadFile[]) => void;
  maxCount?: number;
  disabled?: boolean;
  setFileLoading?: Dispatch<boolean>;
  image?: IShowcaseCover;
}

const ImageUpload = ({
  maxCount = 1,
  disabled = false,
  setFileId,
  setFileLoading,
  image,
}: ImageUploadProps) => {
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const tempFileList: UploadFile[] = [];
    if (image) {
      const imageInstance: UploadFile = {
        name: image.title as string,
        uid: String(image.id) as string,
        url: image.image,
      };
      tempFileList.push(imageInstance);
    }
    setFileList(tempFileList);
  }, [image]);

  const beforeUpload = (file: File) => {
    const isImage = file.type.startsWith("image/");
    if (!isImage) {
      message.error("فایل باید یک عکس باشد");
      return Upload.LIST_IGNORE;
    }

    const isSizeValid = file.size / 1024 / 1024 < 2;
    if (!isSizeValid) {
      message.error("حجم فایل باید کمتر از 2 مگابایت باشد");
      return Upload.LIST_IGNORE;
    }

    return true;
  };

  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");

  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as FileType);
    }

    setPreviewImage(file.url || (file.preview as string));
    setPreviewOpen(true);
  };

  const handleChange: UploadProps["onChange"] = async ({
    fileList: newFileList,
  }) => {
    setFileList(newFileList);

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
        setFileId &&
          setFileLoading &&
          (await postFile(setFileId, setFileLoading, formData));
      } finally {
        setIsUploading(false);
      }
    }
  };

  const uploadButton = (
    <button style={{ border: 0, background: "none" }} type="button">
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>افزودن عکس</div>
    </button>
  );
  return (
    <>
      <Upload
        listType="picture-card"
        fileList={fileList}
        onPreview={handlePreview}
        onChange={handleChange}
        accept=".jpg,.jpeg,.png"
        beforeUpload={beforeUpload}
        disabled={disabled}
      >
        {fileList.length >= maxCount ? null : uploadButton}
      </Upload>
      {previewImage && (
        <Image
          alt="preview"
          wrapperStyle={{ display: "none" }}
          preview={{
            visible: previewOpen,
            onVisibleChange: (visible) => setPreviewOpen(visible),
            afterOpenChange: (visible) => !visible && setPreviewImage(""),
          }}
          src={previewImage}
        />
      )}
    </>
  );
};

export default ImageUpload;
