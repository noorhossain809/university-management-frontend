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
import {
  IAcademicFaculty,
  IDepartment,
  IFaculty,
  IOfferedCourseSchedule,
  IOfferedCourseSection,
} from "@/types";
import {
  useFacultiesQuery,
  useGetMyCoursesQuery,
} from "@/redux/api/facultyApi";

const { confirm } = Modal;

const FacultyCoursesPage = () => {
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
  const { data, isLoading } = useGetMyCoursesQuery({ ...query });
  const faculties = data?.facultyCourses;
  // console.log(faculties);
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
      title: "Course NAme",
      dataIndex: "course",
      render: function (data: any) {
        return <>{data?.title}</>;
      },
    },
    {
      title: "Code",
      dataIndex: "course",
      render: function (data: any) {
        return <>{data?.code}</>;
      },
    },
    {
      title: "Credits",
      dataIndex: "course",
      render: function (data: any) {
        return <>{data?.credits}</>;
      },
    },

    {
      title: "Section",
      dataIndex: "sections",
      render: function (
        data: {
          classSchedule: IOfferedCourseSchedule[];
          section: IOfferedCourseSection;
        }[]
      ) {
        const section = data?.map((el) => el?.section);

        return (
          <>
            {section.map((el: any, index: number) => {
              return (
                <div key={index} style={{ margin: "20px 0px" }}>
                  <span>
                    Sec - {el?.title} ({el?.currentlyEnrolledStudent}/
                    {el?.maxCapacity})
                  </span>
                </div>
              );
            })}
          </>
        );
      },
    },

    {
      title: "Action",
      render: function (data: any) {
        const section: IOfferedCourseSection[] | undefined =
          data?.sections?.map((el: any) => el?.section);
        return (
          <>
            {section?.map((el, index) => {
              return (
                <div key={index} style={{ margin: "20px, 0px" }}>
                  <Link
                    href={`/faculty/courses/students?courseId=${data?.course?.id}&offeredCourseSectionId=${el?.id}`}
                  >
                    <Button type="primary">View all students</Button>
                  </Link>
                </div>
              );
            })}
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
            label: "faculty",
            link: "",
          },
        ]}
      />
      <ActionBar title="Faculty List">
        <Input
          type="text"
          size="large"
          placeholder="Search..."
          style={{ width: "30%" }}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div>
          <Link href="/admin/manage-faculty/create">
            <Button type="primary">Create Faculty</Button>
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
        dataSource={faculties}
        columns={columns}
        pageSize={size}
        totalPages={meta?.total}
        onPaginationChange={onPaginationChange}
        onTableChange={onTableChange}
      />
    </div>
  );
};

export default FacultyCoursesPage;
