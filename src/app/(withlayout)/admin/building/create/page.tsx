"use client";

import Form from "@/components/Forms/Form";
import FormInput from "@/components/Forms/FormInput";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import { useAddBuildingMutation } from "@/redux/api/management/buildingApi";
import { useAddDepartmentMutation } from "@/redux/api/management/departmentApi";
import { Button, Col, Row, message } from "antd";

const BuildingPageCreate = () => {
  const [addBuilding] = useAddBuildingMutation();
  const handleBuildingSubmit = async (data: any) => {
    message.loading("Creating.....");
    try {
      const res = await addBuilding(data).unwrap();
      if (res?.id) {
        message.success("Building created successfully!");
      }
    } catch (err: any) {
      console.error(err.message);
      message.error(err.message);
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
            label: "building",
            link: "/admin/building",
          },
          {
            label: "create",
            link: "",
          },
        ]}
      />
      <Row justify="center" align="middle" style={{ marginTop: "100px" }}>
        <Form submitHandler={handleBuildingSubmit}>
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
              Academic Building Information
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

export default BuildingPageCreate;
