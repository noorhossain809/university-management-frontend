"use client";

import Form from "@/components/Forms/Form";
import FormInput from "@/components/Forms/FormInput";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import { useAddDepartmentMutation } from "@/redux/api/management/departmentApi";
import { Button, Col, Row, message } from "antd";

const DepartmentPageCreate = () => {
  const [addDepartment] = useAddDepartmentMutation();
  const handleDepartmentSubmit = async (data: any) => {
    try {
      const res = await addDepartment(data);
      if (res) {
        message.success("Management-department created successfully!");
      }
    } catch (error: any) {
      console.error(error.message);
      message.error(error.message);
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
            label: "management-department",
            link: "/admin/department",
          },
          {
            label: "create",
            link: "",
          },
        ]}
      />
      <Row justify="center" align="middle" style={{ marginTop: "100px" }}>
        <Form submitHandler={handleDepartmentSubmit}>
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
              Create
            </Button>
          </div>
        </Form>
      </Row>
    </div>
  );
};

export default DepartmentPageCreate;
