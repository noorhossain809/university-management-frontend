"use client";

import ActionBar from "@/components/ui/ActionBar";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import UMTable from "@/components/ui/UMTable";
import { Button, Input, message, Modal, Tag } from "antd";
import Link from "next/link";
import React, { Fragment, useState } from "react";
import { ReloadOutlined, ExclamationCircleFilled } from "@ant-design/icons";
import { useDebounced } from "@/redux/hooks";
import { useGetMyCourseStudentsQuery } from "@/redux/api/facultyApi";
import {
  useGetStudentEnrolledCourseMarksQuery,
  useUpdateFinalMarksMutation,
} from "@/redux/api/studentEnrolledCourseMarkApi";
import BaseRow from "@/components/ui/BaseRow";
import { ExamType } from "@/constants/global";
import dayjs from "dayjs";
import { IStudentEnrolledCourseMark } from "@/types";

const { confirm } = Modal;

const FacultyCourseStudentsResultPage = ({
  searchParams,
}: Record<string, any>) => {
  const { studentId, courseId, offeredCourseSectionId } = searchParams;
  const [academicSemesterId, setAcademicSemesterId] = useState<string>();

  const [updateFinalMarks] = useUpdateFinalMarksMutation();

  const query: Record<string, any> = {};

  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [sortBy, setSortBy] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");

  if (!!studentId || !!courseId || !!offeredCourseSectionId) {
    query["studentId"] = studentId;
    query["courseId"] = courseId;
    query["offeredCourseSectionId"] = offeredCourseSectionId;
  }

  query["page"] = page;
  query["limit"] = size;
  query["sortBy"] = sortBy;
  query["sortOrder"] = sortOrder;
  query["searchTerm"] = searchTerm;

  const { data, isLoading } = useGetStudentEnrolledCourseMarksQuery({
    ...query,
  });
  const studentEnrolledCourseMark = data?.studentEnrolledCourseMarks?.data;
  console.log(studentEnrolledCourseMark);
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

  const handleUpdateFinalMarks = async (values) => {
    try {
      const res = await updateFinalMarks(values);
      console.log(res);

      if (res) {
        message.success("Final Marks Updated Successfully");
      }
    } catch (error: any) {
      message.error(error.message);
    }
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
      title: "Student ID",
      dataIndex: "student",
      render: function (data: any) {
        return (
          <>
            <table>
              <BaseRow title="name">
                {data?.firstName} {data?.middleName} {data?.lastName}
              </BaseRow>
              <BaseRow title="student ID">{data?.studentId}</BaseRow>
            </table>
          </>
        );
      },
    },
    {
      title: "Grade Info",
      render: function (data: any) {
        return (
          <>
            <table>
              <BaseRow title="grade">
                {!data?.grade ? "-" : data?.grade}
              </BaseRow>
              <BaseRow title="total marks">{data?.marks}</BaseRow>
            </table>
          </>
        );
      },
    },
    {
      title: "Exam Type",
      dataIndex: "exam",
      sorter: true,
      render: function (data: any) {
        return (
          <>
            <Tag color={data === ExamType.MIDTERM ? "magenta" : "blue"}>
              {data}
            </Tag>
          </>
        );
      },
    },
    {
      title: "Created at",
      dataIndex: "createdAt",
      render: function (data: any) {
        return data && dayjs(data).format("MMM D, YYYY hh:mm A");
      },
      sorter: true,
    },
    {
      title: "Action",
      render: function (data: any) {
        setAcademicSemesterId(data?.academicSemesterId);
        return (
          <>
            <div style={{ margin: "20px, 0px" }}>
              <Link
                href={`/faculty/update-mark?examType=${data.exam}&marks=${data.marks}&academicSemesterId=${data.academicSemesterId}&studentId=${studentId}&courseId=${courseId}&offeredCourseSectionId=${offeredCourseSectionId}`}
              >
                <Button type="primary">Update marks</Button>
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
            label: "faculty",
            link: "/faculty",
          },
          {
            label: "faculty-courses",
            link: "/faculty/courses",
          },
          {
            label: "student-result",
            link: "",
          },
        ]}
      />
      <ActionBar title="Faculty Course Student Result List">
        <Input
          type="text"
          size="large"
          placeholder="Search..."
          style={{ width: "30%" }}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div>
          {data?.studentEnrolledCourseMarks?.data
            .filter(
              (el: IStudentEnrolledCourseMark) => el.exam === ExamType.FINAL
            )
            .map((el: any, index: number) => {
              if (el.marks > 0) {
                return (
                  <Fragment key={index}>
                    <Button
                      type="primary"
                      onClick={() =>
                        handleUpdateFinalMarks({
                          studentId,
                          academicSemesterId,
                          courseId,
                        })
                      }
                    >
                      Update final mark
                    </Button>
                  </Fragment>
                );
              }
            })}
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
        dataSource={studentEnrolledCourseMark}
        columns={columns}
        pageSize={size}
        totalPages={meta?.total}
        onPaginationChange={onPaginationChange}
        onTableChange={onTableChange}
      />
    </div>
  );
};

export default FacultyCourseStudentsResultPage;
