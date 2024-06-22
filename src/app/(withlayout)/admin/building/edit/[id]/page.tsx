"use client";

import Form from "@/components/Forms/Form";
import FormInput from "@/components/Forms/FormInput";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import {
  useAddBuildingMutation,
  useBuildingQuery,
  useUpdateBuildingMutation,
} from "@/redux/api/management/buildingApi";
import { useAddDepartmentMutation } from "@/redux/api/management/departmentApi";
import { Button, Col, Row, message } from "antd";

const BuildingEditPage = ({ params }: { params: any }) => {
  const { id } = params;
  const { data } = useBuildingQuery(id);

  const [updateBuilding] = useUpdateBuildingMutation();
  const handleBuildingSubmit = async (values: any) => {
    try {
      const res = await updateBuilding({ id, body: values }).unwrap();
      if (!!res) {
        message.success("Building updated successfully!");
      }
    } catch (err: any) {
      console.error(err.message);
      message.error(err.message);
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
            label: "building",
            link: "/admin/building",
          },
          {
            label: "update",
            link: "",
          },
        ]}
      />
      <Row justify="center" align="middle" style={{ marginTop: "100px" }}>
        <Form
          submitHandler={handleBuildingSubmit}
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
              Update
            </Button>
          </div>
        </Form>
      </Row>
    </div>
  );
};

export default BuildingEditPage;
