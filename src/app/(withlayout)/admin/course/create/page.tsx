"use client";

import Form from "@/components/Forms/Form";
import FormInput from "@/components/Forms/FormInput";
import FormMultiSelectField from "@/components/Forms/FormMultiSelectField";
import { SelectOptions } from "@/components/Forms/FormSelectField";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";

import {
  useAddCourseMutation,
  useCoursesQuery,
} from "@/redux/api/management/courseApi";
import { ICourse } from "@/types";
import { Button, Col, Row, message } from "antd";

const CoursePageCreate = () => {
  const { data } = useCoursesQuery({ page: 1, limit: 100 });

  const courses = data?.courses;
  const coursesOptions = courses?.map((course: any) => {
    return {
      label: course?.title,
      value: course?.id,
    };
  });
  const [addCourse] = useAddCourseMutation();
  const handleCourseSubmit = async (data: any) => {
    const coursePreRequisiteOptions = data?.preRequisiteCourses?.map(
      (id: string) => {
        return {
          courseId: id,
        };
      }
    );
    data.credits = parseInt(data.credits);
    data.preRequisiteCourses = coursePreRequisiteOptions;
    try {
      const res = await addCourse(data).unwrap();
      if (res?.id) {
        message.success("Course created successfully!");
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
            label: "course",
            link: "/admin/course",
          },
          {
            label: "create",
            link: "",
          },
        ]}
      />
      <Row justify="center" align="middle" style={{ marginTop: "100px" }}>
        <Form submitHandler={handleCourseSubmit}>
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
                  name="code"
                  type="text"
                  size="large"
                  label="Code"
                  placeholder="code"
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
                  name="credits"
                  type="text"
                  size="large"
                  label="Credits"
                  placeholder="credits"
                />
              </Col>
              <Col
                className="gutter-row"
                span={24}
                style={{
                  marginBottom: "10px",
                }}
              >
                <FormMultiSelectField
                  name="preRequisiteCourses"
                  label="preRequisiteCourses"
                  placeholder="Select"
                  options={coursesOptions as SelectOptions[]}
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

export default CoursePageCreate;
