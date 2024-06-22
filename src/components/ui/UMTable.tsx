import { Table } from "antd";
import React from "react";

type ITableProps = {
  loading?: boolean;
  dataSource: any;
  columns: any;
  pageSize?: number;
  totalPages?: number;
  onPaginationChange?: (page: number, pageSize: number) => void;
  onTableChange?: (pagination: any, filter: any, sorter: any) => void;
};

const UMTable = ({
  columns,
  dataSource,
  pageSize,
  totalPages,
  onPaginationChange,
  onTableChange,
  loading,
}: ITableProps) => {
  const paginationConfig = {
    pageSize: pageSize,
    total: totalPages,
    pageSizeOptions: [5, 10, 15, 20],
    showSizeChanger: true,
    onChange: onPaginationChange,
  };
  return (
    <Table
      loading={loading}
      columns={columns}
      dataSource={dataSource}
      pagination={paginationConfig}
      onChange={onTableChange}
    />
  );
};

export default UMTable;
