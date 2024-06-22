"use client";

import Form from "@/components/Forms/Form";
import FormInput from "@/components/Forms/FormInput";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import {
  useAcademicFacultyQuery,
  useAddAcademicFacultyMutation,
  useUpdateAcademicFacultyMutation,
} from "@/redux/api/academic/facultyApi";
import { useAddDepartmentMutation } from "@/redux/api/departmentApi";
import { academicFacultySchema } from "@/schemas/academicFaculty";
import { departmentSchema } from "@/schemas/department";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Row, message } from "antd";

const AcademicFacultyEditPage = ({ params }: { params: any }) => {
  const { id } = params;

  const { data } = useAcademicFacultyQuery(id);

  const [updateAcademicFaculty] = useUpdateAcademicFacultyMutation();

  const onSubmit = async (values: any) => {
    try {
      const res = await updateAcademicFaculty({ id, body: values }).unwrap();
      if (res?.id) {
        message.success("Academic faculty updated successfully!");
      }
    } catch (error: any) {
      console.error(error.message);
    }
  };

  const defaultValues = {
    title: data?.title || "",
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
            label: "academic-faculty",
            link: "/admin/academic/faculty",
          },
          {
            label: "update",
            link: "",
          },
        ]}
      />
      <Row justify="center" align="middle">
        <Form
          submitHandler={onSubmit}
          defaultValues={defaultValues}
          resolver={yupResolver(academicFacultySchema)}
        >
          <div
            style={{
              border: "1px solid #d9d9d9",
              borderRadius: "5px",
              padding: "15px",
              marginBottom: "10px",
            }}
          >
            <p
              style={{
                fontSize: "18px",
                marginBottom: "10px",
                textAlign: "center",
              }}
            >
              Academic Faculty Information
            </p>
            <>
              <FormInput
                name="title"
                type="name"
                size="large"
                label="Academic Faculty"
              />
            </>
            <Button
              htmlType="submit"
              type="primary"
              style={{ marginTop: "10px", width: "100%" }}
            >
              update
            </Button>
          </div>
        </Form>
      </Row>
    </div>
  );
};

export default AcademicFacultyEditPage;
