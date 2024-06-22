"use client";

import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import { useFacultyQuery } from "@/redux/api/facultyApi";
import { Col, Row } from "antd";
import Image from "next/image";
import React from "react";

const FacultyDetailsPage = ({ params }: { params: any }) => {
  const { id } = params;

  const { data } = useFacultyQuery(id);
  console.log(data);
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
            link: "/admin/manage-faculty",
          },
          {
            label: "details",
            link: "",
          },
        ]}
      />
      <Row style={{ marginTop: "20px" }}>
        <Col span={6}>
          <Image
            src={data?.profileImage}
            alt="profileImage"
            width={300}
            height={350}
          />
        </Col>
        <Col span={16}>
          <div style={{}}>
            <h2>
              Name: {data?.name?.firstName} {data?.name?.middleName}{" "}
              {data?.name?.lastName}
            </h2>
            <h4
              style={{ fontSize: "18px", fontWeight: "400", marginTop: "5px" }}
            >
              Department: {data?.academicDepartment?.title}
            </h4>
            <h5
              style={{ fontSize: "16px", fontWeight: "400", marginTop: "3px" }}
            >
              Email: {data?.email}
            </h5>
            <h5
              style={{ fontSize: "16px", fontWeight: "400", marginTop: "3px" }}
            >
              Gender: {data?.gender}
            </h5>
            <h5
              style={{ fontSize: "16px", fontWeight: "400", marginTop: "3px" }}
            >
              Blood Group: {data?.bloodGroup}
            </h5>
            <h5
              style={{ fontSize: "16px", fontWeight: "400", marginTop: "3px" }}
            >
              Contact No: {data?.contactNo}
            </h5>
            <h5
              style={{ fontSize: "16px", fontWeight: "400", marginTop: "3px" }}
            >
              Emergency Contact No: {data?.emergencyContactNo}
            </h5>
            <h5
              style={{ fontSize: "16px", fontWeight: "400", marginTop: "3px" }}
            >
              Present Address: {data?.presentAddress}
            </h5>
            <h5
              style={{ fontSize: "16px", fontWeight: "400", marginTop: "3px" }}
            >
              Permanent Address: {data?.permanentAddress}
            </h5>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default FacultyDetailsPage;
