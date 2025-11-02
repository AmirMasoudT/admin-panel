"use client";
import disableAfterEndDate from "@/utils/disableAfterEndDate";
import disableBeforeStartDate from "@/utils/disableBeforeStartDate";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Row, Select } from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import { Dayjs } from "dayjs";
import { useIndependentAgentList } from "../hooks/useIndependentAgentList";
import { Option } from "antd/es/mentions";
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
    cityId,
    stateId,
    submitHandler,
    columns,
    independentAgentList,
    independentAgentListLoading,
    pageIndex,
    pageSize,
    setPageIndex,
    setPageSize,
    independentAgentStatus,
  } = useIndependentAgentList();

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          form={form}
          name="independentAgentList"
          layout="vertical"
          initialValues={{}}
          onFinish={submitHandler}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
            <Col span={8}>
              <Form.Item label="نام و نام خانوادگی" name="name">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="تلفن همراه مشاور" name="phone">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="وضعیت" name="status">
                <Select
                  placeholder="انتخاب کنید"
                  allowClear
                  options={independentAgentStatus}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="استان" name="province">
                <Provinces />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="شهر" name="city">
                <Cities stateId={stateId} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="محله" name="region">
                <Regions cityId={cityId} />
              </Form.Item>
            </Col>
            <Col span={8}>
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
            <Col span={8}>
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
          current={pageIndex}
          data={independentAgentList?.data?.items}
          loading={independentAgentListLoading}
          pageSize={pageSize}
          setPageIndex={setPageIndex}
          setPageSize={setPageSize}
          title="لیست مشاوران مستقل"
          total={independentAgentList?.data?.pagination?.count as number}
          keysNotToPrint={["id"]}
        />
      </Card>
    </div>
  );
};

export default Index;
