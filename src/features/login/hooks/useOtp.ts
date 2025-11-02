import { useEffect, useState } from "react";

export const useOtp = (setValue: any) => {
  const [displayValue, setDisplayValue] = useState("");
  const [time, setTime] = useState<number>(10);

  const formatOtp = (value: string) => {
    const onlyNumbers = value.replace(/\D/g, "");
    return onlyNumbers.split("").join(" ");
  };

  useEffect(() => {
    if (time > 0) {
      const timer = setInterval(() => {
        setTime((prevTime) => prevTime - 1);
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [time]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\s/g, "");
    setValue("userOtp", rawValue);
    setDisplayValue(formatOtp(rawValue));
  };

  return {
    displayValue,
    handleInputChange,
    formatTime,
    time,
    setTime,
  };
};
