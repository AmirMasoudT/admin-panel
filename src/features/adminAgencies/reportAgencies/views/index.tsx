"use client";
import disableAfterEndDate from "@/utils/disableAfterEndDate";
import disableBeforeStartDate from "@/utils/disableBeforeStartDate";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Row, Select } from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import { Dayjs } from "dayjs";
import { useReportAgencies } from "../hooks/useReportAgencies";
import Provinces from "@/components/Provinces/views";
import Cities from "@/components/Cities/views";
import Regions from "@/components/Regions/views";
import DeltaTable from "@/components/DeltaTable";
import AgenciesReportSummary from "./AgenciesReportSummary";
import { AgencyType } from "@/components/AgencyType";
import AgencyAdminList from "@/components/AgencyAdminList/views";
const { Option } = Select;

const Index = () => {
  const {
    fromDate,
    setFromDate,
    setToDate,
    form,
    toDate,
    stateId,
    cityId,
    submitHandler,
    agenciesReport,
    agenciesReportLoading,
    agenciesReportDetails,
    columns,
    pageIndex,
    pageSize,
    setPageIndex,
    setPageSize,
  } = useReportAgencies();

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          form={form}
          name="reportAgencies"
          layout="vertical"
          onFinish={submitHandler}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle" className="mb-6">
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
              <Form.Item label="نوع آژانس" name="agencyType">
                <AgencyType />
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

            <Col span={8}>
              <Form.Item label="نام ادمین" name="adminName">
                <AgencyAdminList />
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
          data={agenciesReport?.data?.items?.items}
          loading={agenciesReportLoading}
          pageSize={pageSize}
          setPageIndex={setPageIndex}
          setPageSize={setPageSize}
          title="گزارش فعالیت آژانس‌ها"
          total={agenciesReport?.data?.items?.pagination?.count ?? 0}
        />
        {/* change if you want mr.Tallebi ❤😁 */}
        <AgenciesReportSummary
          count={agenciesReport?.data?.items?.pagination?.count ?? 0}
          summary={agenciesReportDetails}
        />
      </Card>
    </div>
  );
};

export default Index;
