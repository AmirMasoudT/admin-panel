"use client";
import DeltaTable from "@/components/DeltaTable";
import DepositCategories from "@/components/DepositCategories/views";
import DepositStatus from "@/components/DepositStatus/views";
import PropertyTypes from "@/components/PropertyTypes/views";
import disableAfterEndDate from "@/utils/disableAfterEndDate";
import disableBeforeStartDate from "@/utils/disableBeforeStartDate";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Modal, Row, Table } from "antd";
import { DatePicker, JalaliLocaleListener } from "antd-jalali";
import { Dayjs } from "dayjs";
import { useReportList } from "../hooks/useReportList";

const Index = () => {
  const {
    onDepositReportFormSubmit,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    tableColumns,
    reportList,
    setPage,
    page,
    loading,
    paginationData,
    pageSize,
    setPageSize,
    detailsColumns,
    modalData,
    setModalData,
  } = useReportList();

  return (
    <div className="-translate-y-20 w-full h-fit">
      <Card>
        <Form
          name="depositReportList"
          layout="vertical"
          onFinish={onDepositReportFormSubmit}
          onFinishFailed={(errorInfo) => console.log(errorInfo)}
          autoComplete="off"
        >
          <JalaliLocaleListener />
          <Row gutter={24} align="middle">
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
              <Form.Item label="کد ملک" name="propertyCode">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="نام کاربر" name="userName">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="وضعیت" name="status">
                <DepositStatus />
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
          current={page}
          data={reportList}
          loading={loading}
          pageSize={pageSize}
          setPageIndex={setPage}
          setPageSize={setPageSize}
          title="گزارش مدیریت املاک"
          total={paginationData?.count || 0}
          columns={tableColumns}
          keysNotToPrint={["actions"]}
        />
        <Modal
          width="50vw"
          open={modalData.modalOpen}
          onCancel={() => setModalData({ modalOpen: false, modalData: [] })}
          onClose={() => setModalData({ modalOpen: false, modalData: [] })}
          footer={null}
          title="سوابق ملک"
        >
          <Table
            columns={detailsColumns}
            dataSource={modalData.modalData}
            pagination={false}
          />
        </Modal>
      </Card>
    </div>
  );
};

export default Index;
