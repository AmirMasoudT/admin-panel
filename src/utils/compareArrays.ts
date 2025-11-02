import { isEqual } from "lodash";

interface Item {
  id: string;
  text: string;
}

const compareArrays = (a: Item[], b: Item[]) =>
  a.length === b.length &&
  a.every((element, index) => isEqual(element, b[index]));

export default compareArrays;
