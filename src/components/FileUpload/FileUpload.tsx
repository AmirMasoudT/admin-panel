import { UploadOutlined } from "@ant-design/icons";
import type { UploadFile, UploadProps } from "antd";
import { Button, message, Upload } from "antd";

interface FileUploadProps {
  fileList: UploadFile[];
  onChange: (fileList: UploadFile[]) => void;
}

const FileUpload = ({ fileList = [], onChange }: FileUploadProps) => {
  const props: UploadProps = {
    onRemove: () => {
      onChange([]);
    },
    beforeUpload: (file) => {
      const isPDF = file.type === "application/pdf";
      if (!isPDF) {
        message.error("فقط می‌توانید فایل PDF آپلود کنید!");
        return Upload.LIST_IGNORE;
      }

      const isLt10M = file.size / 1024 / 1024 < 10;
      if (!isLt10M) {
        message.error("فایل باید کمتر از 10 مگابایت باشد!");
        return Upload.LIST_IGNORE;
      }

      if (fileList.length >= 1) {
        message.error("شما فقط می‌توانید یک فایل آپلود کنید!");
        return Upload.LIST_IGNORE;
      }

      onChange([file]);
      return false;
    },
    fileList,
    maxCount: 1,
    accept: ".pdf",
  };

  return (
    <Upload {...props}>
      <Button icon={<UploadOutlined />}>انتخاب فایل</Button>
    </Upload>
  );
};

export default FileUpload;
