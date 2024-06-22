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
import FormDynamicFields from "@/components/ui/FormDynamicFields";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import { useAcademicSemestersQuery } from "@/redux/api/academic/academicSemesterApi";
import {
  useAddOfferedCourseMutation,
  useOfferedCoursesQuery,
} from "@/redux/api/management/offeredCourseApi";
import { useAddOfferedCourseSectionMutation } from "@/redux/api/management/offeredCourseSectionApi";
import { useAddSemesterRegistrationMutation } from "@/redux/api/management/semesterRegistrationApi";
import { IOfferedCourse } from "@/types";
import { Button, Col, Row, message } from "antd";
import { useState } from "react";

const OfferedCourseSectionCreatePage = () => {
  const query: Record<string, any> = {};
  const [acDepartmentId, setAcDepartmentId] = useState<string>();
  const [semesterRegistrationId, setSemesterRegistrationId] =
    useState<string>();

  if (!!acDepartmentId) {
    query["academicDepartmentId"] = acDepartmentId;
  }
  if (!!semesterRegistrationId) {
    query["semesterRegistrationId"] = semesterRegistrationId;
  }

  const { data, isLoading } = useOfferedCoursesQuery({
    page: 1,
    limit: 10,
    ...query,
  });
  const meta = data?.meta;

  const offeredCourses = data?.offeredCourses;
  const offeredCoursesOptions = offeredCourses?.data?.map((offCourse: any) => {
    return {
      label: offCourse?.course?.title,
      value: offCourse?.id,
    };
  });

  const [addOfferedCourseSection] = useAddOfferedCourseSectionMutation();

  const handleOfferedCourseSubmit = async (data: any) => {
    console.log(data);
    try {
      data.maxCapacity = parseInt(data?.maxCapacity);
      const res = await addOfferedCourseSection(data).unwrap();
      if (res?.id) {
        message.success("Offered Course Section created successfully!");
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
            label: "offered-course-section",
            link: "/admin/offered-course-section",
          },
          {
            label: "create",
            link: "",
          },
        ]}
      />
      <div style={{ marginTop: "50px" }}>
        <Form submitHandler={handleOfferedCourseSubmit}>
          <p
            style={{
              fontSize: "18px",
              marginBottom: "10px",
            }}
          >
            Offered Course Information
          </p>
          <Row gutter={{ xs: 24, xl: 8, lg: 8, md: 24 }}>
            <Col span={8} style={{ margin: "10px 0" }}>
              <div style={{ margin: "10px 0px" }}>
                <AcademicDepartmentField
                  name="academicDepartmentId"
                  label="Academic Department"
                  onChange={(e) => setAcDepartmentId(e)}
                />
              </div>
              <div style={{ margin: "10px 0px" }}>
                <ACSemesterRegistrationField
                  name="semesterRegistrationId"
                  label="Semester Registration"
                  onChange={(e) => setSemesterRegistrationId(e)}
                />
              </div>
              <div style={{ margin: "10px 0px" }}>
                <FormSelectField
                  size="large"
                  name="offeredCourseId"
                  label="offered Course"
                  placeholder="Select"
                  options={offeredCoursesOptions as SelectOptions[]}
                />
              </div>
              <div style={{ margin: "10px 0px" }}>
                <FormInput
                  name="title"
                  label="Title"
                  placeholder="title"
                  size="large"
                />
              </div>
              <div style={{ margin: "10px 0px" }}>
                <FormInput
                  name="maxCapacity"
                  label="Max Capacity"
                  placeholder="maxCapacity"
                  size="large"
                />
              </div>
              <Button
                htmlType="submit"
                type="primary"
                style={{ marginTop: "15px", width: "100%" }}
              >
                Create
              </Button>
            </Col>
            <Col span={16} style={{ margin: "10px 0" }}>
              <FormDynamicFields />
            </Col>
          </Row>
        </Form>
      </div>
    </div>
  );
};

export default OfferedCourseSectionCreatePage;
