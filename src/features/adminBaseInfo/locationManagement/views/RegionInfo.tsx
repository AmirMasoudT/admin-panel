import Cities from "@/components/Cities/views";
import PageTitle from "@/components/PageTitle/PageTitle";
import Provinces from "@/components/Provinces/views";
import Regions from "@/components/Regions/views";
import RegionsDnD from "@/components/RegionsDnD/views";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Col, Form, Input, Radio, Row, Select, Spin } from "antd";
import dynamic from "next/dynamic";
import { useRegionInfo } from "../hooks/useRegionInfo";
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

const RegionInfo = () => {
  const {
    regionSettingForm,
    stateId,
    cityId,
    regionSettingFormMode,
    onRegionSettingValuesChange,
    onRegionSettingSubmit,
    postLoading,
    setPostLoading,
    placeLocation,
    setPlaceLocation,
  } = useRegionInfo();

  return (
    <>
      <PageTitle title="اطلاعات مربوط به محله های مناطق" />
      <Form
        name="regionSetting"
        form={regionSettingForm}
        layout="vertical"
        initialValues={{
          regionFormMode: regionSettingFormMode,
        }}
        onFinish={onRegionSettingSubmit}
        onFinishFailed={(errorInfo) => console.log(errorInfo)}
        onValuesChange={onRegionSettingValuesChange}
        autoComplete="off"
      >
        <Row gutter={24} align="middle" className="mb-6">
          <Col span={24}>
            <Form.Item name="regionFormMode">
              <Radio.Group value={regionSettingFormMode}>
                <Radio.Button value="newRegion">محله جدید</Radio.Button>
                <Radio.Button value="editRegion">ویرایش محله</Radio.Button>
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
              <Cities stateId={stateId} postLoading={postLoading} />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="محله" name="regionSetting">
              <Regions
                cityId={cityId}
                disabled={regionSettingFormMode === "newRegion"}
                postLoading={postLoading}
              />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="عنوان محله" name="regionSettingInput">
              <Input
                disabled={regionSettingFormMode === "addToList"}
                placeholder="عنوان محله"
              />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="عنوان URL" name="regionSettingUrlInput">
              <Input
                disabled={regionSettingFormMode === "addToList"}
                placeholder="عنوان URL"
              />
            </Form.Item>
          </Col>
          {/* <Col span={6}>
            <Form.Item label="طول جغرافیایی" name="regionLatitudeInput">
              <Input
                disabled={regionSettingFormMode === "addToList"}
                placeholder="طول جغرافیایی"
              />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="عرض جغرافیایی" name="regionLongitudeInput">
              <Input
                disabled={regionSettingFormMode === "addToList"}
                placeholder="عرض جغرافیایی"
              />
            </Form.Item>
          </Col> */}
          <Col span={6}>
            <Form.Item label="تنظیمات" name="regionSettingOptions">
              <Select
                placeholder="تنظیمات"
                disabled={regionSettingFormMode === "addToList"}
              ></Select>
            </Form.Item>
          </Col>
          <Col span={24} className="text-end">
            <Button
              type="primary"
              loading={postLoading}
              size="large"
              icon={
                regionSettingFormMode === "editRegion" ? (
                  <EditOutlined />
                ) : (
                  <PlusOutlined />
                )
              }
              htmlType="submit"
            >
              {regionSettingFormMode === "newRegion"
                ? "افزودن اطلاعات"
                : regionSettingFormMode === "editRegion"
                ? "ویرایش اطلاعات"
                : regionSettingFormMode === "addToList"
                ? "افزودن محله به لیست"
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
          zoom={16}
        />
      </div>
      <RegionsDnD
        cityId={cityId}
        postLoading={postLoading}
        setPostLoading={setPostLoading}
        reset={regionSettingForm.resetFields}
      />
    </>
  );
};

export default RegionInfo;
