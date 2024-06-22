"use client";

import Form from "@/components/Forms/Form";
import FormInput from "@/components/Forms/FormInput";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import {
  useAcademicDepartmentQuery,
  useAddAcademicDepartmentMutation,
  useUpdateAcademicDepartmentMutation,
} from "@/redux/api/academic/academicDepartmentApi";
import { useAcademicFacultyQuery } from "@/redux/api/academic/facultyApi";
import { academicFacultySchema } from "@/schemas/academicFaculty";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Row, message } from "antd";

const AcademicDepartmentEditPage = ({ params }: { params: any }) => {
  const { id } = params;

  const { data: department } = useAcademicDepartmentQuery(id);

  const academicFacultyId = department?.academicFaculty?.syncId;

  const [updateAcademicDepartment] = useUpdateAcademicDepartmentMutation();
  const { isLoading, data } = useAcademicFacultyQuery(academicFacultyId);

  // console.log("faculties", data);
  // const academicFaculties = data?.academicFaculties;

  // const academicFacultyOptions = academicFaculties?.map((faculty) => {
  //   return {
  //     label: faculty?.title,
  //     value: faculty?.id,
  //   };
  // });
  const onSubmit = async (values: any) => {
    try {
      const res = await updateAcademicDepartment({ id, body: values });
      console.log(res);
      if (res) {
        message.success("Academic Department updated successfully!");
      }
    } catch (error: any) {
      console.error(error.message);
    }
  };

  const defaultValues = {
    title: department?.title || "",
    academicFacultyId: data?.title || "",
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
            label: "update",
            link: "",
          },
        ]}
      />
      <Row justify="center" align="middle">
        <Form submitHandler={onSubmit} defaultValues={defaultValues}>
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
                <FormInput
                  name="academicFacultyId"
                  size="large"
                  label="Academic Faculty"
                  type="name"
                  disabled={true}
                />
              </div>
            </div>
            <Button
              htmlType="submit"
              type="primary"
              style={{ marginTop: "15px", width: "100%" }}
            >
              Update
            </Button>
          </div>
        </Form>
      </Row>
    </div>
  );
};

export default AcademicDepartmentEditPage;
