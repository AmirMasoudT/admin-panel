"use client";
import { CheckOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Checkbox,
  Col,
  ConfigProvider,
  Divider,
  Flex,
  Form,
  Input,
  Row,
  Switch,
} from "antd";
import TextArea from "antd/es/input/TextArea";
import { useChargeOfficeWallet } from "../hooks/useChargeOfficeWallet";
import NumberInput from "@/components/NumbericInput";
import ErrorAlert from "@/components/ErrorAlert";

const Index = () => {
  const {
    agencyStatus,
    chargeOfficeWallet,
    submitWalletInfoHandler,
    walletInfo,
    walletInfoLoading,
    walletChargeErrorsList,
    walletChargeLoading,
    submitWalletChargeHandler,
  } = useChargeOfficeWallet();
  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="agencyStatus"
          form={agencyStatus}
          layout="vertical"
          onFinish={submitWalletInfoHandler}
          autoComplete="off"
        >
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={8}>
              <Form.Item
                label="تلفن‌همراه مدیر (نام کاربری)"
                rules={[
                  {
                    pattern: /^(09|۰۹)[\d\u06F0-\u06F9]{9}$/,
                    message: "شماره تلفن‌همراه معتبر نمیباشد",
                  },
                ]}
                name="username"
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={16} className="text-end">
              <Button
                type="primary"
                typeof="submit"
                loading={walletInfoLoading}
                icon={<CheckOutlined />}
                htmlType="submit"
              >
                اطلاعات آژانس
              </Button>
            </Col>
          </Row>
        </Form>
        <Divider>بخش مربوط به اطلاعات کاربر</Divider>
        {walletChargeErrorsList && walletChargeErrorsList?.length > 0 && (
          <ErrorAlert
            errorsList={walletChargeErrorsList}
            showIcon
            title="خطا در شارژ کیف پول"
            type="error"
          />
        )}
        <Form
          name="chargeOfficeWallet"
          form={chargeOfficeWallet}
          layout="vertical"
          initialValues={{}}
          onFinish={submitWalletChargeHandler}
          autoComplete="off"
        >
          <Row gutter={24} align="top" className="mb-6">
            <Col span={12}>
              <Form.Item
                rules={[
                  { required: true, message: "مبلغ مورد نظر را وارد نمایید" },
                ]}
                label="مبلغ مورد نظر (تومان)"
                name="moneyAmount"
                validateTrigger={["onChange"]}
              >
                <NumberInput
                  fieldName="moneyAmount"
                  id="mount"
                  placeholder=""
                  resetFlag={false}
                  setValue={chargeOfficeWallet.setFieldValue}
                />
              </Form.Item>
              <Form.Item label="عنوان تراکنش" name="transactionTitle">
                <TextArea />
              </Form.Item>
              <Flex gap="middle" vertical>
                <Flex gap="middle" align="center">
                  کاهش
                  <Form.Item
                    style={{ padding: 0, margin: 0 }}
                    name="transaction"
                    valuePropName="checked"
                  >
                    <ConfigProvider
                      theme={{
                        token: {
                          colorPrimary: "#21ba45",
                          colorTextTertiary: "#e4002b",
                          colorTextQuaternary: "#e4002b",
                        },
                      }}
                    >
                      <Switch />
                    </ConfigProvider>
                  </Form.Item>
                  افزایش
                </Flex>
                <Flex gap="middle" align="center">
                  <Form.Item
                    style={{ padding: 0, margin: 0 }}
                    name="isGift"
                    valuePropName="checked"
                  >
                    <Checkbox>هدیه</Checkbox>
                  </Form.Item>
                </Flex>
              </Flex>
              <Button
                className="mt-4"
                type="primary"
                icon={<CheckOutlined />}
                htmlType="submit"
                loading={walletChargeLoading}
                disabled={!walletInfo}
              >
                اعمال در کیف پول
              </Button>
            </Col>
            {walletInfo && (
              <Col span={12}>
                <Flex wrap justify="space-between" gap={"10px"} align="center">
                  <Flex gap={"5px"}>
                    <span>نام آژانس :</span>
                    <span>{walletInfo?.data?.result?.agencyName}</span>
                  </Flex>
                  <Flex gap={"5px"}>
                    <span>نام و نام خانوادگی مدیر :</span>
                    <span>{walletInfo?.data?.result?.useName}</span>
                  </Flex>
                  <Flex gap={"5px"}>
                    <span>موجودی کیف پول:</span>
                    <span>{walletInfo?.data?.result?.balanceDisplay}</span>
                  </Flex>
                </Flex>
              </Col>
            )}
          </Row>
        </Form>
      </Card>
    </div>
  );
};

export default Index;
