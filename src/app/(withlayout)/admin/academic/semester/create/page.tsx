"use client";

import Form from "@/components/Forms/Form";
import FormInput from "@/components/Forms/FormInput";
import FormSelectField from "@/components/Forms/FormSelectField";
import FormYearPicker from "@/components/Forms/FormYearPicker";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import { monthOptions, months } from "@/constants/global";
import { useAddAcademicDepartmentMutation } from "@/redux/api/academic/academicDepartmentApi";
import { useAddAcademicSemesterMutation } from "@/redux/api/academic/academicSemesterApi";
import {
  useAcademicFacultiesQuery,
  useAddAcademicFacultyMutation,
} from "@/redux/api/academic/facultyApi";
import { useAddDepartmentMutation } from "@/redux/api/departmentApi";
import { academicFacultySchema } from "@/schemas/academicFaculty";
import { departmentSchema } from "@/schemas/department";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Row, message } from "antd";

const semesterOptions = [
  {
    label: "Autumn",
    value: "Autumn",
  },
  {
    label: "Summer",
    value: "Summer",
  },
  {
    label: "Fall",
    value: "Fall",
  },
];

const AcademicSemesterPageCreate = () => {
  const [addAcademicSemester] = useAddAcademicSemesterMutation();

  const onSubmit = async (data: any) => {
    if (data?.title === "Autumn") data["code"] = "01";
    else if (data?.title === "Summer") data["code"] = "02";
    else data["code"] = "03";
    try {
      const res = await addAcademicSemester(data);
      if (!!res) {
        message.success("Academic Semester created successfully!");
      }
    } catch (error: any) {
      console.error(error.message);
    }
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
            label: "academic-semester",
            link: "/admin/academic/semester",
          },
          {
            label: "create",
            link: "",
          },
        ]}
      />
      <Row justify="center" align="middle">
        <Form
          submitHandler={onSubmit}
          resolver={yupResolver(academicFacultySchema)}
        >
          <div
            style={{
              border: "1px solid #d9d9d9",
              borderRadius: "5px",
              padding: "15px",
              margin: "10px 0px",
            }}
          >
            <p
              style={{
                fontSize: "18px",
                marginBottom: "10px",
                textAlign: "center",
              }}
            >
              Academic Department Information
            </p>
            <div>
              <div style={{ marginTop: "15px" }}>
                <FormSelectField
                  name="title"
                  size="large"
                  label="Title"
                  options={semesterOptions}
                  placeholder="Select"
                />
              </div>
              <div style={{ marginTop: "15px" }}>
                <FormSelectField
                  name="startMonth"
                  size="large"
                  label="Start Month"
                  options={monthOptions}
                  placeholder="Select"
                />
              </div>
              <div style={{ marginTop: "15px" }}>
                <FormSelectField
                  name="endMonth"
                  size="large"
                  label="End Month"
                  options={monthOptions}
                  placeholder="Select"
                />
              </div>
              <div style={{ marginTop: "15px" }}>
                <FormYearPicker
                  name="year"
                  size="large"
                  label="Year"
                  picker="year"
                />
              </div>
            </div>
            <Button
              htmlType="submit"
              type="primary"
              style={{ marginTop: "15px", width: "100%" }}
            >
              Create
            </Button>
          </div>
        </Form>
      </Row>
    </div>
  );
};

export default AcademicSemesterPageCreate;
