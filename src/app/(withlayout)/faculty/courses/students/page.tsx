"use client";

import ActionBar from "@/components/ui/ActionBar";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import UMTable from "@/components/ui/UMTable";
import { Button, Input, message, Modal } from "antd";
import Link from "next/link";
import React, { useState } from "react";
import { ReloadOutlined, ExclamationCircleFilled } from "@ant-design/icons";
import { useDebounced } from "@/redux/hooks";
import { useGetMyCourseStudentsQuery } from "@/redux/api/facultyApi";

const { confirm } = Modal;

const FacultyCourseStudentsPage = ({ searchParams }: Record<string, any>) => {
  const { courseId, offeredCourseSectionId } = searchParams;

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

  if (!!courseId) {
    query["courseId"] = courseId;
  }

  if (!!offeredCourseSectionId) {
    query["offeredCourseSectionId"] = offeredCourseSectionId;
  }
  const { data, isLoading } = useGetMyCourseStudentsQuery({ ...query });
  const facultyCourseStudents = data?.facultyCourseStudent;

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
      title: "Student Name",
      render: function (data: any) {
        return (
          <>
            {data?.firstName} {data?.middleName} {data?.lastName}
          </>
        );
      },
    },
    {
      title: "Student ID",
      dataIndex: "studentId",
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "Contact No",
      dataIndex: "contactNo",
    },

    {
      title: "Action",
      render: function (data: any) {
        return (
          <>
            <div style={{ margin: "20px, 0px" }}>
              <Link
                href={`/faculty/student-result?studentId=${data?.id}&courseId=${courseId}&offeredCourseSectionId=${offeredCourseSectionId}`}
              >
                <Button type="primary">View Marks</Button>
              </Link>
            </div>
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
            label: "faculty-courses",
            link: "/faculty/courses",
          },
        ]}
      />
      <ActionBar title="Faculty Course Students List">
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
        dataSource={facultyCourseStudents}
        columns={columns}
        pageSize={size}
        totalPages={meta?.total}
        onPaginationChange={onPaginationChange}
        onTableChange={onTableChange}
      />
    </div>
  );
};

export default FacultyCourseStudentsPage;
