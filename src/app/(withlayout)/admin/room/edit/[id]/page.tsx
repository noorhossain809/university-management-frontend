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
import {
  useAddRoomMutation,
  useRoomQuery,
  useUpdateRoomMutation,
} from "@/redux/api/management/roomApi";
import { IBuilding } from "@/types";
import { Button, Col, Row, message } from "antd";

const RoomEditPage = ({ params }: { params: any }) => {
  const { id } = params;

  const { data: room } = useRoomQuery(id);

  const [updateRoom] = useUpdateRoomMutation();

  const handleRoomSubmit = async (values: any) => {
    try {
      const res = await updateRoom({ id, body: values });
      if (!!res) {
        message.success("Room updated successfully!");
      }
    } catch (error: any) {
      console.error(error.message);
      message.error(error.message);
    }
  };

  const defaultValues = {
    title: room?.title || "",
    floor: room?.floor || "",
    buildingId: room?.building?.title,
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
            label: "update",
            link: "",
          },
        ]}
      />
      <Row justify="center" align="middle" style={{ marginTop: "100px" }}>
        <Form submitHandler={handleRoomSubmit} defaultValues={defaultValues}>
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
                <FormInput
                  name="buildingId"
                  size="large"
                  label="Building"
                  disabled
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

export default RoomEditPage;
