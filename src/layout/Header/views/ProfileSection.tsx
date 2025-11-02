import { Avatar, Space } from "antd";
import { UserOutlined } from "@ant-design/icons";

const ProfileSection = () => {
  return (
    <Space>
      <Avatar size={50} icon={<UserOutlined />} />
      <Space direction="vertical">
        <div>مهسا حسنی</div>
        <div>UI/UX Designer</div>
      </Space>
    </Space>
  );
};

export default ProfileSection;
