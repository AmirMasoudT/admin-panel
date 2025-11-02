"use client";
import AdminRoles from "@/components/AdminRoles/views";
import Cities from "@/components/Cities/views";
import DeltaTable from "@/components/DeltaTable";
import DepositCategories from "@/components/DepositCategories/views";
import DepositStatus from "@/components/DepositStatus/views";
import PropertyTypes from "@/components/PropertyTypes/views";
import Provinces from "@/components/Provinces/views";
import Regions from "@/components/Regions/views";
import disableAfterEndDate from "@/utils/disableAfterEndDate";
import disableBeforeStartDate from "@/utils/disableBeforeStartDate";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Card, Checkbox, Col, Form, Input, Row } from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import { Dayjs } from "dayjs";
import { useDepositList } from "../hooks/useDepositList";

const Index = () => {
  const {
    depositListForm,
    depositList,
    onDepositListFormSubmit,
    loading,
    stateId,
    cityId,
    setFromDate,
    toDate,
    setToDate,
    fromDate,
    tableColumns,
    depositListResponse,
    pageIndex,
    setPageIndex,
    pageSize,
    setPageSize,
  } = useDepositList();
  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="depositList"
          form={depositListForm}
          layout="vertical"
          initialValues={{
            checkBoxes: { uncheckedDeposits: true },
            status: "1247",
          }}
          onFinish={onDepositListFormSubmit}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={8}>
              <Form.Item
                label="نوع معامله"
                name="depositCategory"
                // rules={[{ required: true, message: "نوع معامله را وارد کنید" }]}
              >
                <DepositCategories />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="نوع ملک"
                name="propertyType"
                // rules={[{ required: true, message: "نوع ملک را وارد کنید" }]}
              >
                <PropertyTypes />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="کد ملک"
                name="propertyCode"
                rules={[
                  // { required: true, message: "کد ملک را وارد کنید" },
                  {
                    validator: (_, value) => {
                      if (value && isNaN(value)) {
                        return Promise.reject("کد ملک باید عدد باشد");
                      }
                      return Promise.resolve();
                    },
                  },
                ]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="استان" name="provinceSetting">
                <Provinces />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="شهر" name="citySetting">
                <Cities stateId={stateId} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="محله" name="regionSetting">
                <Regions cityId={cityId} />
              </Form.Item>
            </Col>
            <Col span={4}>
              <Form.Item
                label="نام مالک/مشاور"
                name="agentName"
                rules={[
                  // { required: true, message: "نام مالک/مشاور را وارد کنید" },
                  {
                    validator: (_, value) => {
                      if (value && /\d/.test(value)) {
                        return Promise.reject("فقط از حروف استفاده کنید");
                      }
                      return Promise.resolve();
                    },
                  },
                ]}
              >
                <Input placeholder="نام" />
              </Form.Item>
            </Col>
            <Col span={4}>
              <Form.Item
                label="نام خانوادگی مالک/مشاور"
                name="agentFamily"
                rules={[
                  // { required: true, message: "نام مالک/مشاور را وارد کنید" },
                  {
                    validator: (_, value) => {
                      if (value && /\d/.test(value)) {
                        return Promise.reject("فقط از حروف استفاده کنید");
                      }
                      return Promise.resolve();
                    },
                  },
                ]}
              >
                <Input placeholder="نام خانوادگی" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="تلفن همراه مالک/مشاور"
                name="agentPhone"
                rules={[
                  // {
                  //   required: true,
                  //   message: "تلفن همراه مالک/مشاور را وارد کنید",
                  // },
                  {
                    pattern: /^(09|۰۹)[\d\u06F0-\u06F9]{9}$/,
                    message: "تلفن همراه معتبر نمی‌باشد",
                  },
                ]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={4}>
              <Form.Item label="از تاریخ" name="fromDate">
                <DatePicker
                  onChange={(date: Dayjs | null) => setFromDate(date)}
                  disabledDate={(currentDate: Dayjs) =>
                    disableAfterEndDate({ currentDate, toDate: toDate })
                  }
                  format="YYYY/MM/DD"
                  className="w-full"
                  placeholder="روز / ماه / سال"
                ></DatePicker>
              </Form.Item>
            </Col>
            <Col span={4}>
              <Form.Item label="تا تاریخ" name="toDate">
                <DatePicker
                  onChange={(date: Dayjs | null) => setToDate(date)}
                  disabledDate={(currentDate: Dayjs) =>
                    disableBeforeStartDate({
                      currentDate,
                      fromDate: fromDate,
                    })
                  }
                  format="YYYY/MM/DD"
                  className="w-full"
                  placeholder="روز / ماه / سال"
                ></DatePicker>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="وضعیت" name="status">
                <DepositStatus />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="انتخاب نوع ثبت کننده" name="userType">
                <AdminRoles />
              </Form.Item>
            </Col>
            <Col span={8} className="translate-y-3">
              <Form.Item
                name="checkBoxGroup"
                // rules={[
                //   {
                //     validator: async (_, __) => {
                //       const extendedDeposits = depositList.getFieldValue([
                //         "checkBoxes",
                //         "extendedDeposits",
                //       ]);

                //       const uncheckedDeposits = depositList.getFieldValue([
                //         "checkBoxes",
                //         "uncheckedDeposits",
                //       ]);
                //       if (!extendedDeposits && !uncheckedDeposits) {
                //         return Promise.reject(
                //           "حداقل یکی از گزینه ها را انتخاب کنید"
                //         );
                //       }
                //       return Promise.resolve();
                //     },
                //   },
                // ]}
              >
                <div className="flex flex-row gap-6">
                  <Form.Item
                    className="m-0"
                    name={["checkBoxes", "extendedDeposits"]}
                    valuePropName="checked"
                  >
                    <Checkbox>املاک تمدید شده</Checkbox>
                  </Form.Item>

                  <Form.Item
                    className="m-0"
                    name={["checkBoxes", "uncheckedDeposits"]}
                    valuePropName="checked"
                  >
                    <Checkbox>املاک بررسی نشده</Checkbox>
                  </Form.Item>
                </div>
              </Form.Item>
            </Col>
          </Row>
          <div className="text-end mb-2">
            <Button
              type="primary"
              size="large"
              icon={<SearchOutlined />}
              htmlType="submit"
            >
              جستجو
            </Button>
          </div>
        </Form>
        <DeltaTable
          columns={tableColumns}
          data={depositList}
          loading={loading}
          current={pageIndex}
          setPageIndex={setPageIndex}
          pageSize={pageSize}
          setPageSize={setPageSize}
          total={depositListResponse?.data?.pagination?.count as number}
          title="لیست املاک ثبت شده"
          keysNotToPrint={["id"]}
        />
      </Card>
    </div>
  );
};

export default Index;
