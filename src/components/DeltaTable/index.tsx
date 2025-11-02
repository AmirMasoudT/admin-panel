"use client";
import { PrinterFilled } from "@ant-design/icons";
import logo from "@/app/assets/logo.png";
import { Button, Flex, Pagination, Table, Tooltip } from "antd";
import Image from "next/image";
import { Dispatch, useRef } from "react";
import { useReactToPrint } from "react-to-print";

interface Props {
  columns: any;
  loading: boolean;
  data: any;
  total: number;
  current: number;
  setPageIndex: Dispatch<number>;
  setPageSize: Dispatch<number>;
  pageSize: number;
  title: string;
  keysNotToPrint?: string[];
}

export default function DeltaTable({
  data,
  loading,
  columns,
  current,
  total,
  pageSize,
  setPageIndex,
  setPageSize,
  title,
  keysNotToPrint,
}: Props) {
  const defaultColumnConfig = {
    align: "center",
  };
  const tableColumns = columns.map((column: any) => ({
    ...defaultColumnConfig,
    ...column,
  }));

  const handleOnChange = (pageValue: number, pageSizeValue: number) => {
    if (pageSizeValue !== pageSize) {
      setPageSize(pageSizeValue);
      setPageIndex(1);
    } else {
      setPageIndex(pageValue);
    }
  };

  const contentRef = useRef<HTMLDivElement>(null);
  const reactToPrintFn = useReactToPrint({ contentRef });
  const columnsToPrint = tableColumns.filter(
    (columns: any) => !keysNotToPrint?.includes(columns.key)
  );
  const PrintTable = () => {
    return (
      <Tooltip placement="right" title="چاپ لیست">
        <Button
          onClick={() => reactToPrintFn()}
          size="large"
          icon={<PrinterFilled />}
        />
      </Tooltip>
    );
  };

  const TablePagination = () => {
    return (
      <Pagination
        total={total}
        align="end"
        pageSize={pageSize}
        current={current}
        onChange={handleOnChange}
        showSizeChanger={total > 10}
      />
    );
  };
  const tableHeader = () => {
    return (
      <Flex justify={pageSize > 10 ? "space-between" : "end"} align="center">
        {pageSize > 10 ? <TablePagination /> : null}
        <Flex gap={20} align="center">
          <span>موارد یافت شده: {total}</span>
          <PrintTable />
        </Flex>
      </Flex>
    );
  };
  const tablePrintHeader = () => {
    return (
      <Flex justify="space-between" align="center">
        <span>گزارش: {title}</span>
        <Image src={logo} alt="logo" />
        <span>موارد یافت شده: {total}</span>
      </Flex>
    );
  };

  return (
    <div>
      <Table<any>
        size="small"
        className="my-3"
        bordered
        title={tableHeader}
        columns={tableColumns}
        loading={loading}
        dataSource={data}
        pagination={false}
      />
      <TablePagination />
      <div ref={contentRef} className="print-show p-10 hidden">
        <Table<any>
          bordered
          size="small"
          title={tablePrintHeader}
          columns={columnsToPrint}
          dataSource={data}
          pagination={false}
        />
      </div>
    </div>
  );
}
