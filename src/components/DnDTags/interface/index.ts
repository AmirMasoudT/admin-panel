export interface Item {
  id: string;
  text: string;
}

export type OptionType = { value: string; label: string };

export interface DraggableTagProps {
  tag: Item;
  handleClose: () => void;
}
