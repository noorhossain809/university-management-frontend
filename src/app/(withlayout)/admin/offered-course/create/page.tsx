"use client";

import ACSemesterRegistrationField from "@/components/Forms/ACSemesterRegistrationField";
import AcademicDepartmentField from "@/components/Forms/AcademicDepartmentField";
import Form from "@/components/Forms/Form";
import FormDatePicker from "@/components/Forms/FormDatePicker";
import FormInput from "@/components/Forms/FormInput";
import FormSelectField, {
  SelectOptions,
} from "@/components/Forms/FormSelectField";
import OfferedCoursesField from "@/components/Forms/OfferedCoursesField";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import { useAcademicSemestersQuery } from "@/redux/api/academic/academicSemesterApi";
import { useAddOfferedCourseMutation } from "@/redux/api/management/offeredCourseApi";
import { useAddSemesterRegistrationMutation } from "@/redux/api/management/semesterRegistrationApi";
import { Button, Col, Row, message } from "antd";

const OfferedCourseCreatePage = () => {
  const query: Record<string, any> = {};
  const { data } = useAcademicSemestersQuery({ ...query });
  const academicSemester = data?.academicSemesters;

  const academicSemesterOptions = academicSemester?.map((acSemester) => {
    return {
      label: acSemester?.title + "-" + acSemester?.year,
      value: acSemester?.id,
    };
  });

  const [addOfferedCourse] = useAddOfferedCourseMutation();

  const handleOfferedCourseSubmit = async (data: any) => {
    console.log(data);
    try {
      const res = await addOfferedCourse(data).unwrap();
      if (res?.id) {
        message.success("Offered Course created successfully!");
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
            label: "offered-course",
            link: "/admin/offered-course",
          },
          {
            label: "create",
            link: "",
          },
        ]}
      />
      <Row justify="center" align="middle" style={{ marginTop: "50px" }}>
        <Form submitHandler={handleOfferedCourseSubmit}>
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
              Offered Course Information
            </p>
            <>
              <Col
                className="gutter-row"
                span={24}
                style={{
                  marginBottom: "10px",
                }}
              >
                <ACSemesterRegistrationField
                  name="semesterRegistrationId"
                  label="Semester Registration"
                />
              </Col>
              <Col
                className="gutter-row"
                span={24}
                style={{
                  marginBottom: "10px",
                }}
              >
                <OfferedCoursesField
                  size="large"
                  name="courseIds"
                  label="Course"
                />
              </Col>
              <Col
                className="gutter-row"
                span={24}
                style={{
                  marginBottom: "10px",
                }}
              >
                <AcademicDepartmentField
                  name="academicDepartmentId"
                  label="Academic Department"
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

export default OfferedCourseCreatePage;
