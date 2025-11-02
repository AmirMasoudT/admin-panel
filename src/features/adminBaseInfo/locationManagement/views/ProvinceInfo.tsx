import PageTitle from "@/components/PageTitle/PageTitle";
import Provinces from "@/components/Provinces/views";
import ProvincesDnD from "@/components/ProvincesDnD/views";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Col, Form, Input, Radio, Row, Spin } from "antd";
import { useProvinceInfo } from "../hooks/useProvinceInfo";
import dynamic from "next/dynamic";

const GetLocationAdmin = dynamic(
  () => import("@/components/Map/GetLocationAdmin"),
  {
    ssr: false,
    loading: () => (
      <Spin tip="در حال بارگذاری نقشه ..." size="large">
        <div className="w-full h-96 mb-6"></div>
      </Spin>
    ),
  }
);

const ProvinceInfo = () => {
  const {
    provinceSettingForm,
    provinceSettingFormMode,
    onProvinceSettingValuesChange,
    onProvinceSettingSubmit,
    postLoading,
    setPostLoading,
    placeLocation,
    setPlaceLocation,
  } = useProvinceInfo();
  return (
    <>
      <PageTitle title="اطلاعات مربوط به استان" />
      <Form
        name="provinceSetting"
        form={provinceSettingForm}
        layout="vertical"
        initialValues={{
          provinceFormMode: provinceSettingFormMode,
        }}
        onFinish={onProvinceSettingSubmit}
        onFinishFailed={(errorInfo) => console.log(errorInfo)}
        onValuesChange={onProvinceSettingValuesChange}
        autoComplete="off"
      >
        <Row gutter={24} align="middle" className="mb-6">
          <Col span={24}>
            <Form.Item name="provinceFormMode">
              <Radio.Group value={provinceSettingFormMode}>
                <Radio.Button value="newProvince">استان جدید</Radio.Button>
                <Radio.Button value="editProvince">ویرایش استان</Radio.Button>
                <Radio.Button value="addToList">افزودن به لیست</Radio.Button>
              </Radio.Group>
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="استان" name="provinceSetting">
              <Provinces
                disabled={provinceSettingFormMode === "newProvince"}
                postLoading={postLoading}
              />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="عنوان استان" name="provinceSettingInput">
              <Input
                disabled={provinceSettingFormMode === "addToList"}
                placeholder="ثبت / ویرایش استان"
              />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="عنوان URL" name="provinceURLInput">
              <Input
                disabled={provinceSettingFormMode === "addToList"}
                placeholder="عنوان URL"
              />
            </Form.Item>
          </Col>
          <Col span={6} className="text-end">
            <Button
              loading={postLoading}
              type="primary"
              size="large"
              icon={
                provinceSettingFormMode === "editProvince" ? (
                  <EditOutlined />
                ) : (
                  <PlusOutlined />
                )
              }
              htmlType="submit"
            >
              {provinceSettingFormMode === "newProvince"
                ? "افزودن اطلاعات"
                : provinceSettingFormMode === "editProvince"
                ? "ویرایش اطلاعات"
                : provinceSettingFormMode === "addToList"
                ? "افزودن شهر به لیست"
                : ""}
            </Button>
          </Col>
        </Row>
      </Form>
      <div className="w-full h-96 mb-6">
        <GetLocationAdmin
          latitude={placeLocation?.lat}
          longitude={placeLocation?.lng}
          setPlaceLocation={setPlaceLocation}
        />
      </div>
      <ProvincesDnD
        postLoading={postLoading}
        setPostLoading={setPostLoading}
        reset={provinceSettingForm.resetFields}
      />
    </>
  );
};

export default ProvinceInfo;
