"use client";

import ActionBar from "@/components/ui/ActionBar";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import UMTable from "@/components/ui/UMTable";
import { Button, Input, message, Modal, Tooltip } from "antd";
import Link from "next/link";
import React, { useState } from "react";
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  ReloadOutlined,
  ExclamationCircleFilled,
  PlayCircleOutlined,
} from "@ant-design/icons";
import { useDebounced } from "@/redux/hooks";
import dayjs from "dayjs";
import { useRoomsQuery } from "@/redux/api/management/roomApi";
import {
  useSemestersRegistrationQuery,
  useSemestersRegistrationsQuery,
  useStartNewSemesterMutation,
} from "@/redux/api/management/semesterRegistrationApi";
import { ISemesterRegistration } from "@/types";

const { confirm } = Modal;

const SemesterPage = () => {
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
  const [startNewSemester] = useStartNewSemesterMutation();
  const { data, isLoading } = useSemestersRegistrationsQuery({ ...query });
  const semesterRegistrations = data?.semesters;
  const meta = data?.meta;

  const handleStartNewSemester = async (id: any) => {
    try {
      const res = await startNewSemester(id).unwrap();
      if (res) {
        message.success(res);
      }
    } catch (error) {}
  };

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
      title: "Start Date",
      dataIndex: "startDate",
      render: function (data: any) {
        return data && dayjs(data).format("MMM D, YYYY hh:mm A");
      },
      sorter: true,
    },
    {
      title: "End Date",
      dataIndex: "endDate",
      render: function (data: any) {
        return data && dayjs(data).format("MMM D, YYYY hh:mm A");
      },
      sorter: true,
    },
    {
      title: "Academic Semester",
      dataIndex: "academicSemester",
      render: function (data: any) {
        return <>{data?.title}</>;
      },
    },
    {
      title: "Min Credit",
      dataIndex: "minCredit",
    },
    {
      title: "Max Credit",
      dataIndex: "maxCredit",
    },
    {
      title: "Status",
      dataIndex: "status",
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
        console.log(data);
        return (
          <>
            <Link href={`/admin/semester-registration/edit/${data?.id}`}>
              <Button style={{ margin: "0px 8px" }} type="primary">
                <EditOutlined />
              </Button>
            </Link>

            {data?.status === "ENDED" && (
              <Tooltip title="Start Semester" placement="bottom">
                {data?.academicSemester?.isCurrent ? (
                  <Button disabled style={{ margin: "0px 8px" }} type="primary">
                    <PlayCircleOutlined />
                  </Button>
                ) : (
                  <Button
                    style={{ margin: "0px 8px" }}
                    type="primary"
                    onClick={() => handleStartNewSemester(data?.id)}
                  >
                    <PlayCircleOutlined />
                  </Button>
                )}
              </Tooltip>
            )}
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
            label: "semester-registration",
            link: "",
          },
        ]}
      />
      <ActionBar title="Semester-Registration List">
        <Input
          type="text"
          size="large"
          placeholder="Search..."
          style={{ width: "30%" }}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div>
          <Link href="/admin/semester-registration/create">
            <Button type="primary">Create Semester-Reg</Button>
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
        dataSource={semesterRegistrations}
        columns={columns}
        pageSize={size}
        totalPages={meta?.total}
        onPaginationChange={onPaginationChange}
        onTableChange={onTableChange}
      />
    </div>
  );
};

export default SemesterPage;
