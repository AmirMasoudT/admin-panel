"use client";

import React from "react";
import { ICustomFieldsItem } from "../interface";
import { useCustomField } from "../hooks/useCustomField";
import { Input, Select } from "antd";

interface Props {
  customField: ICustomFieldsItem;
  append: any;
  setValue: any;
  getValues: any;
}

function CustomFiledInput({ customField, getValues, setValue }: Props) {
  const { customFieldsList, index } = useCustomField(getValues, customField);

  return (
    <div className="w-full flex flex-col gap-1">
      <div className="text-[14px] text-gray-600">{customField.name}</div>
      {customField.options.length > 0 ? (
        <Select
          filterOption={(input, option) =>
            (option?.label ?? "").includes(input)
          }
          showSearch
          value={customFieldsList[index]?.optionId}
          placeholder={customField.name}
          options={customField.options.map((option) => ({
            label:
              option.text === "true"
                ? "دارد"
                : option.text === "false"
                ? "ندارد"
                : option.text,
            value: option.value,
          }))}
          onChange={(_value, option: any) => {
            const index = customFieldsList.findIndex(
              (item: any) => item.id === customField.id
            );

            if (index > -1) {
              customFieldsList[index] = {
                ...customFieldsList[index],
                optionId: option?.value,
              };
            } else {
              customFieldsList.push({
                id: customField.id,
                optionId: option?.value,
              });
            }

            setValue("fieldValues", customFieldsList);
          }}
        />
      ) : (
        <Input
          placeholder={customField.name}
          value={customFieldsList[index]?.value}
          onChange={(e: any) => {
            const index = customFieldsList.findIndex(
              (item: any) => item.id === customField.id
            );

            if (index > -1) {
              customFieldsList[index] = {
                ...customFieldsList[index],
                value: e.target.value,
              };
            } else {
              customFieldsList.push({
                id: customField.id,
                value: e.target.value,
              });
            }

            setValue("fieldValues", customFieldsList);
          }}
        />
      )}
    </div>
  );
}

export default CustomFiledInput;
