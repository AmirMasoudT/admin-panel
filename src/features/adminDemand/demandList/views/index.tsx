"use client";
import Cities from "@/components/Cities/views";
import DeltaTable from "@/components/DeltaTable";
import DepositCategories from "@/components/DepositCategories/views";
import DepositStatus from "@/components/DepositStatus/views";
import PropertyTypes from "@/components/PropertyTypes/views";
import Provinces from "@/components/Provinces/views";
import disableAfterEndDate from "@/utils/disableAfterEndDate";
import disableBeforeStartDate from "@/utils/disableBeforeStartDate";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Row } from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import { Dayjs } from "dayjs";
import { useDemandList } from "../hooks/useDemandList";

const Index = () => {
  const {
    demandListForm,
    onDemandListFormSubmit,
    tableColumns,
    demandList,
    demandListResponse,
    stateId,
    loading,
    setFromDate,
    setToDate,
    fromDate,
    toDate,
    pageIndex,
    setPageIndex,
    pageSize,
    setPageSize,
  } = useDemandList();
  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          form={demandListForm}
          name="demandList"
          layout="vertical"
          initialValues={{}}
          onFinish={onDemandListFormSubmit}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={8}>
              <Form.Item label="نوع معامله" name="depositCategory">
                <DepositCategories />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نوع ملک" name="propertyType">
                <PropertyTypes />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="وضعیت" name="status">
                <DepositStatus />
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
              <Form.Item label="آگهی دهنده" name="bannerUserName">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="تلفن همراه" name="bannerUserPhone">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="کد درخواست" name="demandCode">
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
                    disableBeforeStartDate({ currentDate, fromDate: fromDate })
                  }
                  format="YYYY/MM/DD"
                  className="w-full"
                  placeholder="روز / ماه / سال"
                ></DatePicker>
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
          data={demandList}
          loading={loading}
          current={pageIndex}
          setPageIndex={setPageIndex}
          pageSize={pageSize}
          setPageSize={setPageSize}
          total={demandListResponse?.data?.pagination?.count as number}
          title="لیست درخواست های ملکی"
          keysNotToPrint={["id"]}
        />
      </Card>
    </div>
  );
};

export default Index;
