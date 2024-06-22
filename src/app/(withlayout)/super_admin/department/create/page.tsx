"use client";

import Form from "@/components/Forms/Form";
import FormInput from "@/components/Forms/FormInput";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import { useAddDepartmentMutation } from "@/redux/api/departmentApi";
import { departmentSchema } from "@/schemas/department";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Row, message } from "antd";

const DepartmentPageCreate = () => {
  const [addDepartment] = useAddDepartmentMutation();
  const onSubmit = async (data: any) => {
    try {
      await addDepartment(data);
      message.success("Department created successfully!");
    } catch (error: any) {
      console.error(error.message);
    }
  };
  return (
    <div>
      <UMBreadCrumb
        items={[
          {
            label: "super_admin",
            link: "/super_admin",
          },
          {
            label: "department",
            link: "/super_admin/department",
          },
          {
            label: "create",
            link: "/super_admin/department/create",
          },
        ]}
      />
      <Row justify="center" align="middle">
        <Form submitHandler={onSubmit} resolver={yupResolver(departmentSchema)}>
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
              Department Information
            </p>
            <>
              <FormInput
                name="title"
                type="name"
                size="large"
                label="Department"
              />
            </>
            <Button
              htmlType="submit"
              type="primary"
              style={{ marginTop: "10px", width: "100%" }}
            >
              Create
            </Button>
          </div>
        </Form>
      </Row>
    </div>
  );
};

export default DepartmentPageCreate;
