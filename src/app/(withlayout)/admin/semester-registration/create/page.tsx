"use client";

import Form from "@/components/Forms/Form";
import FormDatePicker from "@/components/Forms/FormDatePicker";
import FormInput from "@/components/Forms/FormInput";
import FormSelectField, {
  SelectOptions,
} from "@/components/Forms/FormSelectField";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import { useAcademicSemestersQuery } from "@/redux/api/academic/academicSemesterApi";
import { useAddSemesterRegistrationMutation } from "@/redux/api/management/semesterRegistrationApi";
import { Button, Col, Row, message } from "antd";

const SemesterRegistrationPageCreate = () => {
  const query: Record<string, any> = {};
  const { data } = useAcademicSemestersQuery({ ...query });
  const academicSemester = data?.academicSemesters;

  const academicSemesterOptions = academicSemester?.map((acSemester) => {
    return {
      label: acSemester?.title + "-" + acSemester?.year,
      value: acSemester?.id,
    };
  });

  const [addSemesterRegistration] = useAddSemesterRegistrationMutation();

  const handleSemesterRegistrationSubmit = async (data: any) => {
    try {
      data.minCredit = parseInt(data?.minCredit);
      data.maxCredit = parseInt(data?.maxCredit);
      const res = await addSemesterRegistration(data).unwrap();
      console.log(res);
      if (res?.id) {
        message.success("Semester registration created successfully!");
      }
    } catch (error: any) {
      console.log(error.message);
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
            label: "semester-registration",
            link: "/admin/semester-registration",
          },
          {
            label: "create",
            link: "",
          },
        ]}
      />
      <Row justify="center" align="middle" style={{ marginTop: "50px" }}>
        <Form submitHandler={handleSemesterRegistrationSubmit}>
          <div
            style={{
              border: "1px solid #d9d9d9",
              borderRadius: "5px",
              padding: "15px",
              margin: "10px 0px",
              width: "400px",
            }}
          >
            <p
              style={{
                fontSize: "18px",
                marginBottom: "10px",
                textAlign: "center",
              }}
            >
              Semester Registration Information
            </p>
            <>
              <Col
                className="gutter-row"
                span={24}
                style={{
                  marginBottom: "10px",
                }}
              >
                <FormDatePicker name="startDate" />
              </Col>
              <Col
                className="gutter-row"
                span={24}
                style={{
                  marginBottom: "10px",
                }}
              >
                <FormDatePicker name="endDate" />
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
                <FormSelectField
                  name="academicSemesterId"
                  size="large"
                  label="Academic Semester"
                  options={academicSemesterOptions as SelectOptions[]}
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

export default SemesterRegistrationPageCreate;
