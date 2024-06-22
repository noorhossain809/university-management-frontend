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
import { IDepartment, IOfferedCourseSchedule } from "@/types";
import { useFacultiesQuery } from "@/redux/api/facultyApi";
import {
  useGetMyCoursesQuery,
  useGetMyCoursesScheduleQuery,
  useStudentsQuery,
} from "@/redux/api/studentApi";
import { useDepartmentsQuery } from "@/redux/api/management/departmentApi";
import { useBuildingsQuery } from "@/redux/api/management/buildingApi";
import { useCoursesQuery } from "@/redux/api/management/courseApi";
import ClassSchedule from "@/components/ui/ClassSchedule";

const { confirm } = Modal;

const StudentCoursesSchedulePage = () => {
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
  const { data, isLoading } = useGetMyCoursesScheduleQuery({ ...query });
  console.log(data);
  const course = data?.myCoursesSchedule;
  const meta = data?.meta;

  const debouncedTerm = useDebounced({
    searchQuery: searchTerm,
    delay: 600,
  });

  if (!!debouncedTerm) {
    query["searchTerm"] = debouncedTerm;
  }

  const onPaginationChange = (page: number, pageSize: number) => {
    console.log(page, pageSize);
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
      title: "Course Name",
      dataIndex: "offeredCourse",
      render: function (data: any) {
        return <>{data?.course?.title}</>;
      },
    },
    {
      title: "Credits",
      dataIndex: "offeredCourse",
      render: function (data: any) {
        return <>{data?.course?.credits}</>;
      },
    },
    {
      title: "Section",
      dataIndex: "offeredCourseSection",
      render: function (data: any) {
        return <>{data?.title}</>;
      },
    },

    {
      title: "Class Schedules",
      dataIndex: "offeredCourseSection",
      render: function (data: any) {
        return (
          <>
            <ClassSchedule
              data={
                data?.offeredCourseClassSchedules as IOfferedCourseSchedule[]
              }
            />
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
            label: "course",
            link: "",
          },
        ]}
      />
      <ActionBar title="Course List">
        <Input
          type="text"
          size="large"
          placeholder="Search..."
          style={{ width: "30%" }}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div>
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
        dataSource={course}
        columns={columns}
        pageSize={size}
        totalPages={meta?.total}
        onPaginationChange={onPaginationChange}
        onTableChange={onTableChange}
      />
    </div>
  );
};

export default StudentCoursesSchedulePage;
