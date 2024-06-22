"use client";

import Form from "@/components/Forms/Form";
import FormInput from "@/components/Forms/FormInput";
import FormMultiSelectField from "@/components/Forms/FormMultiSelectField";
import { SelectOptions } from "@/components/Forms/FormSelectField";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";

import {
  useCourseQuery,
  useCoursesQuery,
  useUpdateCourseMutation,
} from "@/redux/api/management/courseApi";
import { Button, Col, Row, message } from "antd";

const CourseEditPage = ({ params }: { params: any }) => {
  const { id } = params;

  const { data: course } = useCourseQuery(id);

  const { data } = useCoursesQuery({ page: 1, limit: 100 });

  const courses = data?.courses;
  const coursesOptions = courses?.map((course: any) => {
    return {
      label: course?.title,
      value: course?.id,
    };
  });
  const [updateCourse] = useUpdateCourseMutation();

  const handleCourseSubmit = async (values: any) => {
    const coursePreRequisiteOptions = values?.preRequisiteCourses?.map(
      (id: string) => {
        return {
          courseId: id,
        };
      }
    );
    values.credits = parseInt(values.credits);
    values.preRequisiteCourses = coursePreRequisiteOptions;
    try {
      const res = await updateCourse({ id, body: values }).unwrap();
      if (!!res) {
        message.success("Course updated successfully!");
      }
    } catch (error: any) {
      console.error(error.message);
      message.error(error.message);
    }
  };

  const defaultValues = {
    title: course?.title || "",
    code: course?.code || "",
    credits: course?.credits || "",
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
            label: "update",
            link: "",
          },
        ]}
      />
      <Row justify="center" align="middle" style={{ marginTop: "100px" }}>
        <Form submitHandler={handleCourseSubmit} defaultValues={defaultValues}>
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
              Update
            </Button>
          </div>
        </Form>
      </Row>
    </div>
  );
};

export default CourseEditPage;
