import React from "react";

interface Props {
  err: string;
  enableMt?: boolean;
}

const ErrorMessage = ({ err, enableMt }: Props) => {
  return <span className="self-start text-primary-100 text-[13px]">{err}</span>;
};

export default ErrorMessage;
