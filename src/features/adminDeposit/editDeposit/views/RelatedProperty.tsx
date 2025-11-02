import { Card, Divider, Flex, Space, Tag, Typography } from "antd";
import { Field, IRelatedProperty } from "../interface";

interface IRelatedPropertyProps {
  relatedProperty: IRelatedProperty;
}

export default function RelatedProperty({
  relatedProperty,
}: IRelatedPropertyProps) {
  return (
    <Flex
      vertical
      justify="space-between"
      className="shadow-md relative rounded-md overflow-hidden [&>div:not(.cover):not(.info)]:mx-4"
    >
      <div
        style={{
          backgroundImage: `url(${relatedProperty.cover.image})`,
        }}
        className="bg-center bg-cover h-52 text-end py-4 px-2 cover"
      >
        <span className="bg-white bg-opacity-90 text-black p-2 rounded-md">
          کد ملک: {relatedProperty.id}
        </span>
      </div>
      <Flex
        vertical
        gap={16}
        justify="space-between"
        className="py-4 h-[calc(100%-(13rem+4rem))]"
      >
        <div>
          <strong>{relatedProperty.title}</strong>
        </div>
        <div className="flex flex-wrap gap-2">
          {relatedProperty.customFields &&
            relatedProperty.customFields
              .filter(
                (item: Field) =>
                  !["آسانسور", "انباری", "وام", "پارکینگ"].includes(item.key)
              )
              .map((item: Field) => {
                return (
                  <span
                    className="bg-gray-200 p-1 rounded"
                    key={item.key}
                  >{`${item.key}: ${item.value}`}</span>
                );
              })}
        </div>
        <Flex justify="space-between">
          <strong>قیمت کل (تومان):</strong>
          <span className="text-primary-100 text-end">
            {relatedProperty.price}
          </span>
        </Flex>
      </Flex>
      <Flex
        vertical
        justify="space-between"
        className="info h-16 bg-gray-100 p-2"
      >
        <div>
          <strong>نام و نام خانوادگی:</strong>
        </div>
        <div>
          <strong>تلفن همراه:</strong>
        </div>
      </Flex>
    </Flex>
  );
}
