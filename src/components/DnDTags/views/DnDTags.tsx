"use client";
import { SaveFilled } from "@ant-design/icons";
import { closestCorners, DndContext } from "@dnd-kit/core";
import { rectSortingStrategy, SortableContext } from "@dnd-kit/sortable";
import { Button, Flex, Skeleton } from "antd";
import React from "react";
import { useDnDTags } from "../hooks/useDnDTags";
import { OptionType } from "../interface";
import DraggableTag from "./DraggableTag";

const DnDTags = ({
  itemArray,
  setItemArray,
  closeHandler,
  buttonText,
  loading,
}: {
  itemArray: OptionType[];
  setItemArray: (item: OptionType[]) => void;
  closeHandler: (id: string) => void;
  buttonText: string;
  loading: boolean;
}) => {
  const { sensors, handleDragEnd, items, isTagChanged } = useDnDTags(itemArray);

  return (
    <div className="w-full text-end">
      <div className="border rounded-lg border-gray-200 p-2 py-4">
        <DndContext
          sensors={sensors}
          onDragEnd={handleDragEnd}
          collisionDetection={closestCorners}
        >
          <SortableContext items={items} strategy={rectSortingStrategy}>
            <Flex gap="8px 0" wrap>
              {loading
                ? [...Array(30)].map(() => (
                    <Skeleton.Button className="ml-1" size="large" active />
                  ))
                : items.map<React.ReactNode>((item) => (
                    <DraggableTag
                      handleClose={() => closeHandler(item.id)}
                      tag={item}
                      key={item.id}
                    />
                  ))}
            </Flex>
          </SortableContext>
        </DndContext>
      </div>
      <Button
        disabled={!isTagChanged}
        type="primary"
        icon={<SaveFilled />}
        style={{ marginTop: "10px" }}
        onClick={() => {
          setItemArray(
            items.map((item) => ({ value: item.id, label: item.text }))
          );
        }}
      >
        {buttonText}
      </Button>
    </div>
  );
};

export default DnDTags;
