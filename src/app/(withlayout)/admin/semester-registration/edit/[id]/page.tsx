"use client";

import AcademicSemesterField from "@/components/Forms/AcademicSemesterField";
import Form from "@/components/Forms/Form";
import FormDatePicker from "@/components/Forms/FormDatePicker";
import FormInput from "@/components/Forms/FormInput";
import FormSelectField, {
  SelectOptions,
} from "@/components/Forms/FormSelectField";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import { semesterRegistrationStatus } from "@/constants/global";
import {
  useSemestersRegistrationQuery,
  useUpdateSemestersRegistrationMutation,
} from "@/redux/api/management/semesterRegistrationApi";
import { Button, Col, Row, message } from "antd";
import dayjs from "dayjs";

const SemesterRegistrationEditPage = ({ params }: { params: any }) => {
  const { id } = params;
  const { data } = useSemestersRegistrationQuery(id);
  const statusOptions = semesterRegistrationStatus
    .map((status) => {
      return {
        label: status,
        value: status,
        disabled: false,
      };
    })
    .map((el) => {
      if (data?.status === "UPCOMING") {
        if (el?.value === "ENDED") {
          el.disabled = true;
        }
      } else if (data?.status === "ONGOING") {
        if (el?.value === "UPCOMING") {
          el.disabled = true;
        }
      } else if (data?.status === "ENDED") {
        if (el?.value === "UPCOMING" || el?.value === "ONGOING") {
          el.disabled = true;
        }
      }
      return el;
    });
  const query: Record<string, any> = {};

  const [updateSemestersRegistration] =
    useUpdateSemestersRegistrationMutation();

  const updateSemesterRegistrationSubmit = async (values: any) => {
    const timeObject = { ...values };
    timeObject["startDate"] = dayjs(timeObject["startDate"]).toISOString();
    timeObject["endDate"] = dayjs(timeObject["endDate"]).toISOString();
    timeObject["minCredit"] = Number(timeObject["minCredit"]);
    timeObject["maxCredit"] = Number(timeObject["maxCredit"]);
    try {
      const res = await updateSemestersRegistration({
        id,
        body: timeObject,
      }).unwrap();
      if (res?.id) {
        message.success("Semester registration updated successfully!");
      }
    } catch (error: any) {
      console.log(error.message);
      message.error(error.message);
    }
  };

  const defaultValues = {
    startDate: data?.startDate || "",
    endDate: data?.endDate || "",
    maxCredit: data?.maxCredit || "",
    minCredit: data?.minCredit || "",
    status: data?.status || "",
    academicSemesterId: data?.academicSemester?.id || "",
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
            label: "semester-registration",
            link: "/admin/semester-registration",
          },
          {
            label: "edit",
            link: "",
          },
        ]}
      />
      <Row style={{ marginTop: "50px" }}>
        <Form
          submitHandler={updateSemesterRegistrationSubmit}
          defaultValues={defaultValues}
        >
          <div style={{ width: "400px" }}>
            <p
              style={{
                fontSize: "18px",
                marginBottom: "10px",
                textAlign: "center",
              }}
            >
              Semester Registration Edit Information
            </p>
            <>
              <Col
                className="gutter-row"
                span={24}
                style={{
                  marginBottom: "10px",
                }}
              >
                <FormDatePicker
                  name="startDate"
                  label="Start Date"
                  size="large"
                />
              </Col>
              <Col
                className="gutter-row"
                span={24}
                style={{
                  marginBottom: "10px",
                }}
              >
                <FormDatePicker name="endDate" label="End Date" size="large" />
              </Col>
              <Col
                className="gutter-row"
                span={24}
                style={{
                  marginBottom: "10px",
                }}
              >
                <FormInput
                  name="minCredit"
                  type="text"
                  label="Min Credit"
                  size="large"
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
                  name="maxCredit"
                  type="text"
                  label="Max Credit"
                  size="large"
                />
              </Col>
              <Col
                className="gutter-row"
                span={24}
                style={{
                  marginBottom: "10px",
                }}
              >
                <AcademicSemesterField
                  name="academicSemesterId"
                  label="Academic Semester"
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
                  name="status"
                  size="large"
                  options={statusOptions}
                  label="Status"
                  placeholder="Select"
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

export default SemesterRegistrationEditPage;
