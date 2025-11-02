"use client";
import Cities from "@/components/Cities/views";
import DeltaTable from "@/components/DeltaTable";
import Provinces from "@/components/Provinces/views";
import Regions from "@/components/Regions/views";
import disableAfterEndDate from "@/utils/disableAfterEndDate";
import disableBeforeStartDate from "@/utils/disableBeforeStartDate";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Card, Checkbox, Col, Form, Input, Row, Select } from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import { Dayjs } from "dayjs";
import { useAgenciesList } from "../hooks/useAgenciesList";
import AgencyAdminList from "@/components/AgencyAdminList/views";

const { Option } = Select;

const Index = () => {
  const {
    deactivityFromDate,
    deactivityToDate,
    membershipFromDate,
    membershipToDate,
    setDeactivityFromDate,
    setDeactivityToDate,
    setMembershipFromDate,
    setMembershipToDate,
    agenciesListForm,
    stateId,
    adminNameOptions,
    agencyStatusOptions,
    cityId,
    columns,
    agenciesList,
    loading,
    pageIndex,
    setPageIndex,
    submitHandler,
    agenciesListResponse,
    pageSize,
    setPageSize,
  } = useAgenciesList();

  return (
    <div className="-translate-y-20 flex flex-col gap-3 w-full h-fit">
      <Card>
        <Form
          form={agenciesListForm}
          name="agenciesList"
          layout="vertical"
          initialValues={{ agencyStatus: "1" }}
          onFinish={submitHandler}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={8}>
              <Form.Item label="شماره پروانه آژانس" name="agencyLicenseNumber">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نام آژانس" name="agencyName">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="تلفن ثابت آژانس" name="agencyPhone">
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
            <Col span={8}>
              <Form.Item label="وضعیت آژانس" name="agencyStatus">
                <Select placeholder="انتخاب کنید" allowClear>
                  {agencyStatusOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item label="تاریخ عضویت (از)" name="membershipFromDate">
                <DatePicker
                  onChange={(date: Dayjs | null) => {
                    setMembershipFromDate(date);
                  }}
                  disabledDate={(currentDate: Dayjs) =>
                    disableAfterEndDate({
                      currentDate,
                      toDate: membershipToDate,
                    })
                  }
                  format="YYYY/MM/DD"
                  className="w-full"
                  placeholder="روز / ماه / سال"
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="تاریخ عضویت (تا)" name="membershipToDate">
                <DatePicker
                  onChange={(date: Dayjs | null) => setMembershipToDate(date)}
                  disabledDate={(currentDate: Dayjs) =>
                    disableBeforeStartDate({
                      currentDate,
                      fromDate: membershipFromDate,
                    })
                  }
                  format="YYYY/MM/DD"
                  className="w-full"
                  placeholder="روز / ماه / سال"
                ></DatePicker>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="تلفن همراه مدیر" name="managerPhone">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نام ادمین" name="adminName">
                <AgencyAdminList />
              </Form.Item>
            </Col>
            <Col span={8} className="flex flex-row gap-6">
              <Form.Item
                className="m-0"
                name="selectedDeposits"
                valuePropName="checked"
              >
                <Checkbox>املاک برگزیده</Checkbox>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="تاریخ پایان فعالیت (از)"
                name="deactivityFromDate"
              >
                <DatePicker
                  onChange={(date: Dayjs | null) => setDeactivityFromDate(date)}
                  disabledDate={(currentDate: Dayjs) =>
                    disableAfterEndDate({
                      currentDate,
                      toDate: deactivityToDate,
                    })
                  }
                  format="YYYY/MM/DD"
                  className="w-full"
                  placeholder="روز / ماه / سال"
                ></DatePicker>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="تاریخ پایان فعالیت (تا)"
                name="deactivityToDate"
              >
                <DatePicker
                  onChange={(date: Dayjs | null) => setDeactivityToDate(date)}
                  disabledDate={(currentDate: Dayjs) =>
                    disableBeforeStartDate({
                      currentDate,
                      fromDate: deactivityFromDate,
                    })
                  }
                  format="YYYY/MM/DD"
                  className="w-full"
                  placeholder="روز / ماه / سال"
                ></DatePicker>
              </Form.Item>
            </Col>
            <Col span={8} className="text-end">
              <Button
                type="primary"
                size="large"
                icon={<SearchOutlined />}
                htmlType="submit"
              >
                جستجو
              </Button>
            </Col>
          </Row>
        </Form>
        <DeltaTable
          columns={columns}
          data={agenciesList}
          loading={loading}
          current={pageIndex}
          setPageIndex={setPageIndex}
          pageSize={pageSize}
          setPageSize={setPageSize}
          total={agenciesListResponse?.data?.pagination?.count as number}
          title="لیست آژانس ها"
          keysNotToPrint={["id"]}
        />
      </Card>
    </div>
  );
};

export default Index;
