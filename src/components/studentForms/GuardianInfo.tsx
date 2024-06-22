"use client";

import { Col, Row } from "antd";
import React from "react";
import FormInput from "../Forms/FormInput";
import FormTextArea from "../Forms/FormTextArea";

const GuardianInfo = () => {
  return (
    <div
      style={{
        padding: "15px",
        marginBottom: "10px",
        marginTop: "10px",
      }}
    >
      <p style={{ fontSize: "18px", fontWeight: "500", margin: "5px 0px" }}>
        Guardian information
      </p>
      <Row gutter={{ xs: 24, xl: 8, lg: 8, md: 24 }}>
        <Col span={8} style={{ margin: "10px 0" }}>
          <FormInput
            name="student.guardian.fatherName"
            label="Father name"
            size="large"
          />
        </Col>

        <Col span={8} style={{ margin: "10px 0" }}>
          <FormInput
            name="student.guardian.fatherOccupation"
            label="Father occupation"
            size="large"
          />
        </Col>

        <Col span={8} style={{ margin: "10px 0" }}>
          <FormInput
            name="student.guardian.fatherContactNo"
            label="Father contact no."
            size="large"
          />
        </Col>

        <Col span={8} style={{ margin: "10px 0" }}>
          <FormInput
            name="student.guardian.motherName"
            label="Mother name"
            size="large"
          />
        </Col>

        <Col span={8} style={{ margin: "10px 0" }}>
          <FormInput
            name="student.guardian.motherOccupation"
            label="Mother occupation"
            size="large"
          />
        </Col>

        <Col span={8} style={{ margin: "10px 0" }}>
          <FormInput
            name="student.guardian.motherContactNo"
            label="Mother contact no."
            size="large"
          />
        </Col>

        <Col span={12} style={{ margin: "10px 0" }}>
          <FormTextArea
            name="student.guardian.address"
            label="Permanent address"
            rows={4}
          />
        </Col>
      </Row>
    </div>
  );
};

export default GuardianInfo;
