import { Skeleton } from "antd";
import dynamic from "next/dynamic";
import "react-quill/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill"), {
  ssr: false,
  loading: () => <Skeleton.Input block active style={{ height: "334px" }} />,
});

const modules = {
  toolbar: [
    [
      "bold",
      "italic",
      "underline",
      "strike",
      { script: "sub" },
      { script: "super" },
    ],
    ["clean"],
    [
      { list: "ordered" },
      { list: "bullet" },
      { indent: "-1" },
      { indent: "+1" },
    ],
    ["blockquote"],
    [{ align: [] }, { direction: "rtl" }],
    [{ color: [] }, { background: [] }],
    ["link"],
  ],
};

const formats = [
  "bold",
  "italic",
  "underline",
  "strike",
  "blockquote",
  "list",
  "bullet",
  "indent",
  "link",
  "align",
  "clean",
  "direction",
  "background",
  "color",
  "script",
];
interface OnChangeHandler {
  (e: string): void;
}

type Props = {
  value?: string;
  onChange?: OnChangeHandler;
};

const TextEditor = ({ value, onChange }: Props) => {
  const handleChange = (content: string) => {
    // Strip HTML tags and check if content is empty
    const strippedContent = content.replace(/<[^>]*>/g, "").trim();

    // If content is empty, pass null or empty string based on your form needs
    if (!strippedContent && onChange) {
      onChange(""); // or onChange(null) if your form expects null
    } else if (onChange) {
      onChange(content);
    }
  };

  return (
    <>
      <ReactQuill
        style={{ direction: "ltr" }}
        theme="snow"
        value={value || ""}
        onChange={handleChange}
        modules={modules}
        formats={formats}
      />
    </>
  );
};

export default TextEditor;
