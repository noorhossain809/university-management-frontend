"use client";

import Form from "@/components/Forms/Form";
import FormInput from "@/components/Forms/FormInput";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import {
  useDepartmentQuery,
  useUpdateDepartmentMutation,
} from "@/redux/api/management/departmentApi";
import { Button, Col, Row, message } from "antd";

const DepartmentEditPage = ({ params }: { params: any }) => {
  const { id } = params;

  const { data } = useDepartmentQuery(id);
  const [updateDepartment] = useUpdateDepartmentMutation();

  const handleDepartmentSubmit = async (values: any) => {
    try {
      const res = await updateDepartment({ id, body: values });
      if (!!res) {
        message.success("Management-department updated successfully!");
      }
    } catch (error: any) {
      console.error(error.message);
      message.error(error.message);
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
            label: "management-department",
            link: "/admin/department",
          },
          {
            label: "update",
            link: "",
          },
        ]}
      />
      <Row justify="center" align="middle" style={{ marginTop: "100px" }}>
        <Form
          submitHandler={handleDepartmentSubmit}
          defaultValues={defaultValues}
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
            <>
              <Col
                className="gutter-row"
                span={24}
                style={{
                  marginBottom: "10px",
                }}
              >
                <FormInput
                  name="title"
                  type="text"
                  size="large"
                  label="Title"
                  placeholder="title"
                />
              </Col>
            </>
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

export default DepartmentEditPage;
