"use client";

import Form from "@/components/Forms/Form";
import FormInput from "@/components/Forms/FormInput";
import ActionBar from "@/components/ui/ActionBar";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import { useUpdateMarksMutation } from "@/redux/api/studentEnrolledCourseMarkApi";
import { Button, Col, Row, message } from "antd";
import React from "react";

const UpdateMarkPage = ({ searchParams }: Record<string, any>) => {
  const {
    examType,
    marks,
    academicSemesterId,
    studentId,
    courseId,
    offeredCourseSectionId,
  } = searchParams;

  const [updateMarks] = useUpdateMarksMutation();

  const onSubmit = async (values: any) => {
    values.marks = parseInt(values.marks);
    try {
      const res = await updateMarks(values).unwrap();
      console.log(res);
      if (res) {
        message.success("Marks updated successfully");
      }
    } catch (err: any) {
      message.error(err.message);
    }
  };

  const defaultValues = {
    examType,
    marks,
    academicSemesterId,
    studentId,
    courseId,
    offeredCourseSectionId,
  };
  return (
    <>
      <UMBreadCrumb
        items={[
          {
            label: "faculty",
            link: "/faculty",
          },
          {
            label: "student-result",
            link: "/faculty/student-result",
          },
          {
            label: "update-mark",
            link: "",
          },
        ]}
      />
      <ActionBar title="Student Result Update"></ActionBar>
      <Form defaultValues={defaultValues} submitHandler={onSubmit}>
        <p>Exam type: {examType}</p>
        <Row>
          <Col
            span={10}
            style={{
              margin: "10px 0px",
            }}
          >
            <FormInput name="marks" label="Marks" />
          </Col>
          <Col span={24}>
            <Button type="primary" htmlType="submit">
              Update
            </Button>
          </Col>
        </Row>
      </Form>
    </>
  );
};

export default UpdateMarkPage;
