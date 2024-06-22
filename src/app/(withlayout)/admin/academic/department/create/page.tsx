"use client";

import Form from "@/components/Forms/Form";
import FormInput from "@/components/Forms/FormInput";
import FormSelectField from "@/components/Forms/FormSelectField";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import { useAddAcademicDepartmentMutation } from "@/redux/api/academic/academicDepartmentApi";
import {
  useAcademicFacultiesQuery,
  useAddAcademicFacultyMutation,
} from "@/redux/api/academic/facultyApi";
import { useAddDepartmentMutation } from "@/redux/api/departmentApi";
import { academicFacultySchema } from "@/schemas/academicFaculty";
import { departmentSchema } from "@/schemas/department";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Row, message } from "antd";

const AcademicDepartmentPageCreate = () => {
  const [addAcademicDepartment] = useAddAcademicDepartmentMutation();
  const { isLoading, data } = useAcademicFacultiesQuery({
    limit: 100,
    page: 1,
  });
  const academicFaculties = data?.academicFaculties;

  const academicFacultyOptions = academicFaculties?.map((faculty) => {
    return {
      label: faculty?.title,
      value: faculty?.id,
    };
  });
  const onSubmit = async (data: any) => {
    try {
      await addAcademicDepartment(data);
      message.success("Academic Department created successfully!");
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
            label: "academic-department",
            link: "/admin/academic/department",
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
              <div style={{ marginBottom: "15px" }}>
                <FormInput
                  name="title"
                  type="name"
                  size="large"
                  label="Academic Department"
                />
              </div>
              <div>
                <FormSelectField
                  name="academicFacultyId"
                  size="large"
                  label="Academic Faculty"
                  options={academicFacultyOptions}
                  placeholder="Select"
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

export default AcademicDepartmentPageCreate;
