"use client";

import Form from "@/components/Forms/Form";
import FormInput from "@/components/Forms/FormInput";
import ActionBar from "@/components/ui/ActionBar";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import {
  useDepartmentQuery,
  useUpdateDepartmentMutation,
} from "@/redux/api/management/departmentApi";
import { departmentSchema } from "@/schemas/department";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Row, message } from "antd";

type IDProps = {
  params: any;
};

const EditDepartmentPage = ({ params }: IDProps) => {
  const { id } = params;
  const { isLoading, data } = useDepartmentQuery(id);

  const [updateDepartment] = useUpdateDepartmentMutation();

  const onSubmit = async (values: { title: string }) => {
    try {
      await updateDepartment({ id, body: values });
      message.success("Department updated successfully!");
    } catch (error: any) {
      console.error(error.message);
    }
  };

  const defaultValues = {
    title: data?.title,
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
            label: "update",
            link: "",
          },
        ]}
      />
      <ActionBar title="Department Update"></ActionBar>

      <Row justify="center" align="middle">
        <Form
          submitHandler={onSubmit}
          resolver={yupResolver(departmentSchema)}
          defaultValues={defaultValues}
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
              Update
            </Button>
          </div>
        </Form>
      </Row>
    </div>
  );
};

export default EditDepartmentPage;
