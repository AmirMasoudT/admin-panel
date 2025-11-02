import { useEffect, useRef, useState } from "react";
import { Item, OptionType } from "../interface";
import compareArrays from "@/utils/compareArrays";
import type { DragEndEvent } from "@dnd-kit/core";
import { PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";

const convertOptions = (options: OptionType[]) => {
  return options.map((option) => ({
    id: option.value,
    text: option.label,
  }));
};

export const useDnDTags = (itemArray: OptionType[]) => {
  const [isTagChanged, setIsTagChanged] = useState<boolean>(false);
  const [items, setItems] = useState<Item[]>([]);
  const prevItems = useRef<Item[]>([]); // Changed to an array type

  useEffect(() => {
    if (itemArray) {
      setItems(convertOptions(itemArray));
      prevItems.current = convertOptions(itemArray);
    }
  }, [itemArray]);

  useEffect(() => {
    if (compareArrays(prevItems.current, items)) {
      setIsTagChanged(false);
    } else {
      setIsTagChanged(true);
    }
  }, [items]);

  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) {
      return;
    }
    if (active.id !== over.id) {
      setItems((data) => {
        const oldIndex = data.findIndex((item) => item.id === active.id);
        const newIndex = data.findIndex((item) => item.id === over.id);
        return arrayMove(data, oldIndex, newIndex);
      });
    }
  };

  return {
    items,
    isTagChanged,
    handleDragEnd,
    sensors,
  };
};
