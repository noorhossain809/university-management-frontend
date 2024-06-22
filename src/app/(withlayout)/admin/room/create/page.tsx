"use client";

import Form from "@/components/Forms/Form";
import FormInput from "@/components/Forms/FormInput";
import FormSelectField, {
  SelectOptions,
} from "@/components/Forms/FormSelectField";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import {
  useAddBuildingMutation,
  useBuildingsQuery,
} from "@/redux/api/management/buildingApi";
import { useAddDepartmentMutation } from "@/redux/api/management/departmentApi";
import { useAddRoomMutation } from "@/redux/api/management/roomApi";
import { IBuilding } from "@/types";
import { Button, Col, Row, message } from "antd";

const RoomPageCreate = () => {
  const [addRoom] = useAddRoomMutation();

  const { data } = useBuildingsQuery({ page: 1, limit: 100 });
  const buildings = data?.buildings;

  const buildingOptions = buildings?.map((building: any) => {
    return {
      label: building?.title,
      value: building?.id,
    };
  });

  const handleRoomSubmit = async (data: any) => {
    try {
      const res = await addRoom(data);
      if (res) {
        message.success("Room created successfully!");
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
            label: "room",
            link: "/admin/room",
          },
          {
            label: "create",
            link: "",
          },
        ]}
      />
      <Row justify="center" align="middle" style={{ marginTop: "100px" }}>
        <Form submitHandler={handleRoomSubmit}>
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
              <Col
                className="gutter-row"
                span={24}
                style={{
                  marginBottom: "10px",
                }}
              >
                <FormInput
                  name="floor"
                  type="text"
                  size="large"
                  label="Floor"
                  placeholder="floor"
                />
              </Col>
              <Col
                className="gutter-row"
                span={24}
                style={{
                  marginBottom: "10px",
                }}
              >
                <FormSelectField
                  name="buildingId"
                  size="large"
                  label="Select Building"
                  options={buildingOptions as SelectOptions[]}
                  placeholder="Select"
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

export default RoomPageCreate;
