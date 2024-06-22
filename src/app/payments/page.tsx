"use client";

import { Button, Result } from "antd";
import { ResultStatusType } from "antd/es/result";
import { useRouter } from "next/navigation";
import React from "react";

function PaymentResultPage({ searchParams }: any) {
  const { status } = searchParams;
  const router = useRouter();

  const resultTitle =
    status === "success" ? "Successfully Paid" : "Something Went Wrong...";
  return (
    <>
      <Result
        status={status as ResultStatusType}
        title={resultTitle}
        extra={[
          <Button
            type="primary"
            key="console"
            onClick={() => router.push("/student/payment")}
          >
            Back to payment list
          </Button>,
        ]}
      />
    </>
  );
}

export default PaymentResultPage;
