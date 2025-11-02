import Cities from "@/components/Cities/views";
import CitiesDnD from "@/components/CitiesDnD/views";
import PageTitle from "@/components/PageTitle/PageTitle";
import Provinces from "@/components/Provinces/views";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Col, Form, Input, Radio, Row, Select, Spin } from "antd";
import dynamic from "next/dynamic";
import { useCityInfo } from "../hooks/useCityInfo";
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

const CityInfo = () => {
  const {
    stateId,
    citySettingForm,
    citySettingFormMode,
    onCitySettingValuesChange,
    onCitySettingSubmit,
    postLoading,
    setPostLoading,
    placeLocation,
    setPlaceLocation,
  } = useCityInfo();

  return (
    <>
      <PageTitle title="اطلاعات مربوط به شهر" />
      <Form
        name="citySetting"
        form={citySettingForm}
        layout="vertical"
        initialValues={{
          cityFormMode: citySettingFormMode,
        }}
        onFinish={onCitySettingSubmit}
        onFinishFailed={(errorInfo) => console.log(errorInfo)}
        onValuesChange={onCitySettingValuesChange}
        autoComplete="off"
      >
        <Row gutter={24} align="middle" className="mb-6">
          <Col span={24}>
            <Form.Item name="cityFormMode">
              <Radio.Group value={citySettingFormMode}>
                <Radio.Button value="newCity">شهر جدید</Radio.Button>
                <Radio.Button value="editCity">ویرایش شهر</Radio.Button>
                <Radio.Button value="addToList">افزودن به لیست</Radio.Button>
              </Radio.Group>
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="استان" name="provinceSetting">
              <Provinces postLoading={postLoading} />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="شهر" name="citySetting">
              <Cities
                stateId={stateId}
                disabled={citySettingFormMode === "newCity"}
                postLoading={postLoading}
              />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="عنوان شهر" name="citySettingInput">
              <Input
                disabled={citySettingFormMode === "addToList"}
                placeholder="ثبت / ویرایش شهر"
              />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="عنوان URL" name="cityURLInput">
              <Input
                disabled={citySettingFormMode === "addToList"}
                placeholder="عنوان URL"
              />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="تنظیمات" name="selectSetting">
              <Select placeholder="تنظیمات"></Select>
            </Form.Item>
          </Col>
          <Col span={18} className="text-end">
            <Button
              type="primary"
              size="large"
              icon={
                citySettingFormMode === "editCity" ? (
                  <EditOutlined />
                ) : (
                  <PlusOutlined />
                )
              }
              htmlType="submit"
            >
              {citySettingFormMode === "newCity"
                ? "افزودن اطلاعات"
                : citySettingFormMode === "editCity"
                ? "ویرایش اطلاعات"
                : citySettingFormMode === "addToList"
                ? "افزودن شهر به لیست"
                : ""}
            </Button>
            {citySettingFormMode === "addToList" && (
              <Button
                className="mr-2"
                loading={postLoading}
                type="primary"
                size="large"
                icon={<PlusOutlined />}
              >
                بروزرسانی
              </Button>
            )}
          </Col>
        </Row>
      </Form>
      <div className="w-full h-96 mb-6">
        <GetLocationAdmin
          latitude={placeLocation?.lat}
          longitude={placeLocation?.lng}
          setPlaceLocation={setPlaceLocation}
          zoom={13}
        />
      </div>
      <CitiesDnD
        stateId={stateId}
        postLoading={postLoading}
        setPostLoading={setPostLoading}
        reset={citySettingForm.resetFields}
      />
    </>
  );
};

export default CityInfo;
