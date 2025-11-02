"use client";
import disableAfterEndDate from "@/utils/disableAfterEndDate";
import disableBeforeStartDate from "@/utils/disableBeforeStartDate";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Row, Select } from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import { Dayjs } from "dayjs";
import { useDepositBlackList } from "../hooks/useDepositBlackList";
import DepositCategories from "@/components/DepositCategories/views";
import PropertyTypes from "@/components/PropertyTypes/views";
import Provinces from "@/components/Provinces/views";
import Cities from "@/components/Cities/views";
import Regions from "@/components/Regions/views";
import DeltaTable from "@/components/DeltaTable";

const Index = () => {
  const {
    fromDate,
    setFromDate,
    setToDate,
    toDate,
    form,
    province,
    city,
    submitHandler,
    blackListDeposits,
    blackListDepositsLoading,
    columns,
    pageIndex,
    pageSize,
    setPageIndex,
    setPageSize,
  } = useDepositBlackList();

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="depositBlackList"
          form={form}
          layout="vertical"
          onFinish={submitHandler}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={12}>
              <Form.Item label="نوع معامله" name="dealKind">
                <DepositCategories />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="نوع ملک" name="depositKind">
                <PropertyTypes />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="استان" name="province">
                <Provinces />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="شهر" name="city">
                <Cities stateId={province} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="محله" name="region">
                <Regions cityId={city} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نام مالک/مشاور" name="agentName">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="کد ملک" name="depositCode">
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
                />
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
                />
              </Form.Item>
            </Col>
          </Row>
          <div className="text-end">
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
          columns={columns}
          current={pageIndex}
          data={blackListDeposits?.data?.items}
          loading={blackListDepositsLoading}
          pageSize={pageSize}
          setPageIndex={setPageIndex}
          setPageSize={setPageSize}
          title="لیست املاک سیاه"
          total={blackListDeposits?.data?.pagination?.count as number}
          keysNotToPrint={["id"]}
        />
      </Card>
    </div>
  );
};

export default Index;
