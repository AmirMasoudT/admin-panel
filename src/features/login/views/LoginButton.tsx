import { Button, Spin } from "antd";

interface Props {
  btnText: string;
  isLoading: boolean;
}

const LoginButton = ({ btnText, isLoading }: Props) => {
  return (
    <Button type="primary" size="large" htmlType="submit" className="w-1/2">
      {isLoading ? (
        <Spin className="[&_.ant-spin-dot-holder]:text-white" />
      ) : (
        btnText
      )}
    </Button>
  );
};

export default LoginButton;
