/* eslint-disable react-hooks/rules-of-hooks */
"use client";

import ActionBar from "@/components/ui/ActionBar";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import UMTable from "@/components/ui/UMTable";
import { useDebounced } from "@/redux/hooks";
import { Button, Input, Tag } from "antd";
import { ReloadOutlined } from "@ant-design/icons";
import { useState } from "react";
import {
  useInitiatePaymentMutation,
  useMyPaymentsQuery,
} from "@/redux/api/paymentApi";
import { PaymentStatus, PaymentType } from "@/constants/global";
import dayjs from "dayjs";
import UMModal from "@/components/ui/UMModal";
import { useRouter } from "next/navigation";

const viewPayment = () => {
  const query: Record<string, any> = {};

  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [sortBy, setSortBy] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [open, setOpen] = useState<boolean>(false);

  const [paymentType, setPaymentType] = useState<string>("");
  const [academicSemesterId, setAcademicSemesterId] = useState<string>("");

  query["page"] = page;
  query["limit"] = size;
  query["sortBy"] = sortBy;
  query["sortOrder"] = sortOrder;
  query["searchTerm"] = searchTerm;

  const { data } = useMyPaymentsQuery({ ...query });
  console.log("my payments", data?.myPayments?.data);
  const myPayments = data?.myPayments?.data;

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

  const [initiatePayment] = useInitiatePaymentMutation();
  const router = useRouter();

  const handleInitialPayment = async (data: any) => {
    console.log("data", data);
    try {
      const res = await initiatePayment(data).unwrap();
      console.log("res", res);
      router.push(res?.paymentUrl?.data);
    } catch (error) {}
  };

  const columns = [
    {
      title: "Student Info",
      dataIndex: "student",
      render: function (data: any, myPayments: any) {
        return (
          <table
            style={{
              border: "1px solid #d9d9d9",
              borderRadius: "5px",
              padding: "10px",
            }}
          >
            <tr style={{ margin: "0px 0px" }}>
              <td
                style={{
                  fontWeight: 700,
                  marginRight: "10px",
                  textTransform: "capitalize",
                  textAlign: "left",
                }}
              >
                name
              </td>
              <td style={{ textAlign: "left", padding: "5px 15px" }}>
                <span style={{ marginLeft: "10px", textAlign: "right" }}>
                  {myPayments.student?.firstName}{" "}
                  {myPayments?.student?.middleName}{" "}
                  {myPayments?.student?.lastName}
                </span>
              </td>
            </tr>

            <tr style={{ margin: "0px 0px" }}>
              <td
                style={{
                  fontWeight: 700,
                  marginRight: "10px",
                  textTransform: "capitalize",
                  textAlign: "left",
                }}
              >
                Student id
              </td>
              <td style={{ textAlign: "left", padding: "5px 15px" }}>
                <span style={{ marginLeft: "10px", textAlign: "right" }}>
                  {myPayments?.student?.studentId}
                </span>
              </td>
            </tr>
          </table>
        );
      },
    },
    {
      title: "Semester",
      dataIndex: "academicSemester",
      render: function (data: any, myPayments: any) {
        return (
          <>
            {myPayments?.academicSemester?.title} -{" "}
            {myPayments?.academicSemester?.year}
          </>
        );
      },
    },
    {
      title: "Full Payment Amount",
      render: function (data: any, myPayments: any) {
        return (
          <table
            style={{
              border: "1px solid #d9d9d9",
              borderRadius: "5px",
              padding: "10px",
            }}
          >
            <tr style={{ margin: "0px 0px" }}>
              <td
                style={{
                  fontWeight: 700,
                  marginRight: "10px",
                  textTransform: "capitalize",
                  textAlign: "left",
                }}
              >
                full payment amount
              </td>
              <td style={{ textAlign: "left", padding: "5px 15px" }}>
                <span style={{ marginLeft: "10px", textAlign: "right" }}>
                  {myPayments?.fullPaymentAmount} Tk
                </span>
              </td>
            </tr>
            <tr style={{ margin: "0px 0px" }}>
              <td
                style={{
                  fontWeight: 700,
                  marginRight: "10px",
                  textTransform: "capitalize",
                  textAlign: "left",
                }}
              >
                partial payment amount
              </td>
              <td style={{ textAlign: "left", padding: "5px 15px" }}>
                <span style={{ marginLeft: "10px", textAlign: "right" }}>
                  {myPayments?.partialPaymentAmount} Tk
                </span>
              </td>
            </tr>
            <tr style={{ margin: "0px 0px" }}>
              <td
                style={{
                  fontWeight: 700,
                  marginRight: "10px",
                  textTransform: "capitalize",
                  textAlign: "left",
                }}
              >
                total due amount
              </td>
              <td style={{ textAlign: "left", padding: "5px 15px" }}>
                <span style={{ marginLeft: "10px", textAlign: "right" }}>
                  {myPayments?.totalDueAmount} Tk
                </span>
              </td>
            </tr>
            <tr style={{ margin: "0px 0px" }}>
              <td
                style={{
                  fontWeight: 700,
                  marginRight: "10px",
                  textTransform: "capitalize",
                  textAlign: "left",
                }}
              >
                total paid amount
              </td>
              <td style={{ textAlign: "left", padding: "5px 15px" }}>
                <span style={{ marginLeft: "10px", textAlign: "right" }}>
                  {myPayments?.totalPaidAmount} Tk
                </span>
              </td>
            </tr>
          </table>
        );
      },
    },
    {
      title: "Payment Status",
      dataIndex: "paymentStatus",
      render: function (data: any, myPayments: any) {
        return (
          <div style={{ textAlign: "center" }}>
            {data === PaymentStatus.PENDING.toString() && (
              <Tag color="yellow">Pending</Tag>
            )}

            {data === PaymentStatus.FULL_PAID.toString() && (
              <Tag color="green">Paid</Tag>
            )}

            {data === PaymentStatus.PARTIAL_PAID.toString() && (
              <Tag color="orange">Partial Paid</Tag>
            )}
          </div>
        );
      },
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
      title: "Action",
      render: function (data: any) {
        return (
          <>
            {data.paymentStatus === PaymentStatus.PENDING && (
              <>
                <Button
                  type="primary"
                  style={{ marginLeft: "3px" }}
                  onClick={() => {
                    setOpen(true);
                    setAcademicSemesterId(data?.academicSemesterId);
                    setPaymentType(PaymentType.PARTIAL);
                  }}
                >
                  Pay Partial
                </Button>
                <Button
                  type="primary"
                  style={{ marginLeft: "3px" }}
                  onClick={() => {
                    setOpen(true),
                      setAcademicSemesterId(data?.academicSemesterId),
                      setPaymentType(PaymentType.FULL);
                  }}
                >
                  Pay Full
                </Button>
              </>
            )}

            {data.paymentStatus === PaymentStatus.PARTIAL_PAID && (
              <Button
                type="primary"
                style={{ marginLeft: "3px" }}
                onClick={() => {
                  setOpen(true),
                    setAcademicSemesterId(data?.academicSemesterId),
                    setPaymentType(PaymentType.FULL);
                }}
              >
                full payment
              </Button>
            )}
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
            label: "payment",
            link: "",
          },
        ]}
      />
      <ActionBar title="My Payment List">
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
        dataSource={myPayments}
        columns={columns}
        pageSize={size}
        totalPages={5}
        onPaginationChange={onPaginationChange}
        onTableChange={onTableChange}
      />
      <UMModal
        title="Online Payment"
        isOpen={open}
        closeModal={() => setOpen(false)}
        handleOk={() => {
          if (paymentType === PaymentType.PARTIAL) {
            handleInitialPayment({
              academicSemesterId: academicSemesterId,
              paymentType: PaymentType.PARTIAL,
            });
          } else if (paymentType === PaymentType.FULL) {
            handleInitialPayment({
              academicSemesterId: academicSemesterId,
              paymentType: PaymentType.FULL,
            });
          }
        }}
      >
        <>
          <p>Payment: {paymentType}</p>
          <p className="my-5">Click Ok button to proceed payment</p>
        </>
      </UMModal>
    </div>
  );
};

export default viewPayment;
