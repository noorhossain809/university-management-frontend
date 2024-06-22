"use client";

import { Col, Row } from "antd";
import FormInput from "../Forms/FormInput";
import FormSelectField from "../Forms/FormSelectField";
import {
  acDepartmentOptions,
  acSemesterOptions,
  bloodGroupOptions,
  departmentOptions,
  facultyOptions,
  genderOptions,
} from "@/constants/global";
import UploadImage from "../ui/UploadImage";
import AcademicDepartmentField from "../Forms/AcademicDepartmentField";
import AcademicFacultyField from "../Forms/AcademicFacultyField";
import AcademicSemesterField from "../Forms/AcademicSemesterField";

const StudentInfo = ({ data }) => {
  console.log("info data", data);
  return (
    <div
      style={{
        padding: "15px",
        marginBottom: "10px",
      }}
    >
      <p style={{ fontSize: "18px", fontWeight: "500", margin: "5px 0px" }}>
        Student information
      </p>
      <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
        <Col
          className="gutter-row"
          span={6}
          style={{
            marginBottom: "10px",
          }}
        >
          <FormInput
          
            name="student.name.firstName"
            type="name"
            size="large"
            label="First Name"
          />
        </Col>
        <Col
          className="gutter-row"
          span={6}
          style={{
            marginBottom: "10px",
          }}
        >
          <FormInput
            name="student.name.middleName"
            type="name"
            size="large"
            label="Middle Name"
          />
        </Col>
        <Col
          className="gutter-row"
          span={6}
          style={{
            marginBottom: "10px",
          }}
        >
          <FormInput
            name="student.name.lastName"
            type="name"
            size="large"
            label="Last Name"
          />
        </Col>
        <Col
          className="gutter-row"
          span={6}
          style={{
            marginBottom: "10px",
          }}
        >
          <FormInput
            name="password"
            type="password"
            size="large"
            label="Enter Password"
            placeholder="enter password"
          />
        </Col>
        <Col
          className="gutter-row"
          span={8}
          style={{
            marginBottom: "10px",
          }}
        >
          <AcademicDepartmentField
            name="student.academicDepartment"
            label="Academic Department"
          />
        </Col>
        <Col
          className="gutter-row"
          span={8}
          style={{
            marginBottom: "10px",
          }}
        >
          <AcademicFacultyField
            name="student.academicFaculty"
            label="Academic Faculty"
          />
        </Col>
        <Col
          className="gutter-row"
          span={8}
          style={{
            marginBottom: "10px",
          }}
        >
          <AcademicSemesterField
            name="student.academicSemester"
            label="Academic Semester"
          />
        </Col>
        <Col
          className="gutter-row"
          span={8}
          style={{
            marginBottom: "10px",
          }}
        >
          <FormSelectField
            name="student.gender"
            size="large"
            label="Gender"
            options={genderOptions}
            placeholder="Select"
          />
        </Col>
        <Col
          className="gutter-row"
          span={8}
          style={{
            marginBottom: "10px",
          }}
        >
          <UploadImage name="file" />
        </Col>
      </Row>
    </div>
  );
};

export default StudentInfo;
