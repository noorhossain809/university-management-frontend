"use client";

import ActionBar from "@/components/ui/ActionBar";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import UMTable from "@/components/ui/UMTable";
import { Button, Input, message, Modal } from "antd";
import Link from "next/link";
import React, { useState } from "react";
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  ReloadOutlined,
  ExclamationCircleFilled,
} from "@ant-design/icons";
import { useDebounced } from "@/redux/hooks";
import dayjs from "dayjs";
import { useAdminsQuery } from "@/redux/api/adminApi";
import { ICourse, IDepartment } from "@/types";
import { useOfferedCourseSectionsQuery } from "@/redux/api/management/offeredCourseSectionApi";

const { confirm } = Modal;

const OfferedCourseSectionPage = () => {
  const query: Record<string, any> = {};

  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [sortBy, setSortBy] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");

  query["page"] = page;
  query["limit"] = size;
  query["sortBy"] = sortBy;
  query["sortOrder"] = sortOrder;
  query["searchTerm"] = searchTerm;
  const { data, isLoading } = useOfferedCourseSectionsQuery({ ...query });
  const offeredCourseSections = data?.offeredCourseSections?.data;
  console.log(offeredCourseSections);
  const meta = data?.meta;

  const debouncedTerm = useDebounced({
    searchQuery: searchTerm,
    delay: 600,
  });

  if (!!debouncedTerm) {
    query["searchTerm"] = debouncedTerm;
  }

  const onPaginationChange = (page: number, pageSize: number) => {
    setPage(page);
    setSize(pageSize);
  };

  const showDeleteConfirm = (id: string) => {
    confirm({
      title: "Are you sure delete this task?",
      icon: <ExclamationCircleFilled />,
      content: "Some descriptions",
      okText: "Yes",
      okType: "danger",
      cancelText: "No",
      onOk() {
        try {
          // deleteDepartment(id);
          message.success("Department deleted successfully!");
        } catch (error: any) {
          console.error(error.message);
        }
      },
      onCancel() {
        console.log("Cancel");
      },
    });
  };

  const columns = [
    {
      title: "Offered Course",
      dataIndex: "OfferedCourse",
      sorter: true,
      render: function (data: any) {
        return <>{data?.course?.title}</>;
      },
    },
    {
      title: "Section",
      dataIndex: "title",
      sorter: true,
    },
    {
      title: "max capacity",
      dataIndex: "maxCapacity",
      sorter: true,
    },
    {
      title: "Currently enrolled student",
      dataIndex: "currentlyEnrolledStudent",
      sorter: true,
    },
    {
      title: "CreatedAt",
      dataIndex: "createdAt",
      render: function (data: any) {
        return data && dayjs(data).format("MMM D, YYYY hh:mm A");
      },
      sorter: true,
    },
    {
      title: "UpdatedAt",
      dataIndex: "updatedAt",
      render: function (data: any) {
        return data && dayjs(data).format("MMM D, YYYY hh:mm A");
      },
      sorter: true,
    },
    {
      title: "Action",
      render: function (data: any) {
        return (
          <>
            <Link href={`/super_admin/admin/edit/${data?.id}`}>
              <Button
                style={{ margin: "0px 8px" }}
                type="primary"
                onClick={() => console.log(data)}
              >
                <EditOutlined />
              </Button>
            </Link>
            <Button
              type="primary"
              danger
              onClick={() => showDeleteConfirm(data?.id)}
            >
              <DeleteOutlined />
            </Button>
          </>
        );
      },
    },
  ];

  const onTableChange = (pagination: any, filter: any, sorter: any) => {
    const { order, field } = sorter;
    console.log(order, field);
    setSortBy(field as string);
    setSortOrder(order === "ascend" ? "asc" : "desc");
  };

  const resetFilters = () => {
    setSortBy("");
    setSortOrder("");
    setSearchTerm("");
  };
  return (
    <div>
      <UMBreadCrumb
        items={[
          {
            label: "admin",
            link: "/admin",
          },
          {
            label: "offered-course-section",
            link: "",
          },
        ]}
      />
      <ActionBar title="Offered-Course-Section List">
        <Input
          type="text"
          size="large"
          placeholder="Search..."
          style={{ width: "30%" }}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div>
          <Link href="/admin/offered-course-section/create">
            <Button type="primary">Create</Button>
          </Link>
          {(!!sortBy || !!sortOrder || !!searchTerm) && (
            <Button
              onClick={resetFilters}
              type="primary"
              style={{ margin: "0px 10px" }}
            >
              <ReloadOutlined />
            </Button>
          )}
        </div>
      </ActionBar>
      <UMTable
        loading={isLoading}
        dataSource={offeredCourseSections}
        columns={columns}
        pageSize={size}
        totalPages={meta?.total}
        onPaginationChange={onPaginationChange}
        onTableChange={onTableChange}
      />
    </div>
  );
};

export default OfferedCourseSectionPage;
