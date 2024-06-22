"use client";

import ActionBar from "@/components/ui/ActionBar";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import UMTable from "@/components/ui/UMTable";
import { Button, Card, Col, Input, message, Modal, Row, Tag } from "antd";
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
import { IDepartment } from "@/types";
import { useFacultiesQuery } from "@/redux/api/facultyApi";
import {
  useGetMyCoursesQuery,
  useMyAcademicReportQuery,
  useStudentsQuery,
} from "@/redux/api/studentApi";
import { useDepartmentsQuery } from "@/redux/api/management/departmentApi";
import { useBuildingsQuery } from "@/redux/api/management/buildingApi";
import { useCoursesQuery } from "@/redux/api/management/courseApi";

const { confirm } = Modal;

const MyAcademicReportPage = () => {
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
  const { data, isLoading } = useMyAcademicReportQuery({ ...query });
  console.log(data);

  const academicInfo = data?.courses;
  console.log(academicInfo);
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
      title: "Grade Report",
      dataIndex: "",
      render: function (data: any) {
        return (
          <>
            <div style={{ marginBottom: "15px" }}>
              <div>
                <b>
                  {data?.academicSemester?.title} -{" "}
                  {data?.academicSemester?.year} -{" "}
                  <Tag color="blue">
                    <b>
                      {data?.academicSemester?.isCurrent === true
                        ? "ONGOING"
                        : ""}
                    </b>
                  </Tag>
                </b>
              </div>
              <ul style={{ listStyle: "none", marginTop: "20px" }}>
                {data?.completedCourses.map((el: any) => {
                  console.log(el);
                  return (
                    <li key={el?.id}>
                      <div
                        style={{
                          border: "1px solid #d9d9d9",
                          borderRadius: "5px",
                          marginBottom: "5px",
                          padding: "10px",
                        }}
                      >
                        <b>{el?.course?.title}</b>
                        <div>
                          <span>
                            Grade: <b>{el?.grade}</b>
                          </span>
                          <span style={{ marginLeft: "20px" }}>
                            CGPA: <b>{el?.point}</b>
                          </span>
                          <span style={{ marginLeft: "20px" }}>
                            Status: <b>{el?.status}</b>
                          </span>
                          <span style={{ marginLeft: "20px" }}>
                            Marks: <b>{el?.totalMarks}</b>
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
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
            label: "student",
            link: "/student",
          },
          {
            label: "academic-report",
            link: "",
          },
        ]}
      />
      <ActionBar title="My Academic Report"></ActionBar>
      <Row gutter={24} style={{ marginBottom: "15px" }}>
        <Col span={12}>
          <Card title="Total CGPA">
            <b>{data?.academicInfo?.cgpa}</b>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="Total completed credit">
            <b>
              {data?.academicInfo?.totalCompletedCredit}{" "}
              {data?.academicInfo?.totalCompletedCredit <= 1
                ? "credit"
                : "credits"}
            </b>
          </Card>
        </Col>
      </Row>
      <UMTable
        loading={isLoading}
        dataSource={data?.courses}
        columns={columns}
        pageSize={size}
        totalPages={meta?.total}
        onPaginationChange={onPaginationChange}
        onTableChange={onTableChange}
      />
    </div>
  );
};

export default MyAcademicReportPage;
