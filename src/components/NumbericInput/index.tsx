"use client";
import React, { ReactNode, useEffect, useState } from "react";
import num2persian from "num2persian";
import { Input } from "antd";
import { UseFormSetValue } from "react-hook-form";

interface Props {
  id: string;
  placeholder: string;
  fieldName: string;
  setValue: UseFormSetValue<any>;
  resetFlag: boolean;
  value?: string;
  suffix?: string | ReactNode;
  onChange?: Function;
}

const convertPersianToEnglish = (str: string) => {
  return str.replace(/[۰-۹]/g, (digit) =>
    String.fromCharCode(digit.charCodeAt(0) - 1728)
  );
};

const NumberInput = ({
  id,
  placeholder,
  fieldName,
  setValue,
  resetFlag,
  suffix,
  value,
  onChange,
}: Props) => {
  const [displayInput, setDisplayInput] = useState<string>("");
  const [numericValue, setNumericValue] = useState<string>("");

  useEffect(() => {
    if (resetFlag) {
      setDisplayInput("");
      setNumericValue("");
    }
  }, [resetFlag]);

  useEffect(() => {
    value &&
      setValue(fieldName, value?.replace(/,/g, ""), { shouldValidate: true });
    setNumericValue(value?.replace(/,/g, "") as string);
    setDisplayInput(
      value ? Number(value.replace(/,/g, "")).toLocaleString("en-US") : ""
    );
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let inputValue = e.target.value;

    inputValue = convertPersianToEnglish(inputValue);

    const rawValue = inputValue.replace(/,/g, "");

    if (!isNaN(Number(rawValue)) || inputValue === "") {
      setValue(fieldName, rawValue, { shouldValidate: true });
      onChange?.(rawValue);

      setNumericValue(rawValue);

      setDisplayInput(rawValue ? Number(rawValue).toLocaleString("en-US") : "");
    }
  };

  return (
    <div>
      <Input
        type="text"
        id={id}
        placeholder={placeholder}
        maxLength={27}
        value={displayInput}
        onChange={handleChange}
        suffix={suffix}
      />
      {numericValue && (
        <p className="text-[14px] text-gray-400 mt-1">
          {num2persian(parseFloat(numericValue))}
        </p>
      )}
    </div>
  );
};

export default NumberInput;
