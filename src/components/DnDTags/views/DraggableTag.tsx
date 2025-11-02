import { useSortable } from "@dnd-kit/sortable";
import { DraggableTagProps } from "../interface";
import { CloseOutlined } from "@ant-design/icons";
import { Tag } from "antd";

const commonStyle: React.CSSProperties = {
  cursor: "move",
  transition: "unset",
  padding: 8,
  direction: "ltr",
  fontSize: "0.875rem",
};

const DraggableTag: React.FC<DraggableTagProps> = (props) => {
  const { tag, handleClose } = props;
  const { listeners, transform, transition, isDragging, setNodeRef } =
    useSortable({ id: tag.id });

  const style = transform
    ? {
        ...commonStyle,
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        transition: isDragging ? "unset" : transition,
      }
    : commonStyle;

  return (
    <Tag
      style={style}
      closable
      closeIcon={
        <CloseOutlined style={{ color: "red", fontSize: "0.875rem" }} />
      }
      onClose={handleClose}
    >
      <span ref={setNodeRef} {...listeners}>
        {tag.text}
      </span>
    </Tag>
  );
};

export default DraggableTag;
