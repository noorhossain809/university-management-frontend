"use client";

import StepperForm from "@/components/stepperForm/StepperForm";
import GuardianInfo from "@/components/studentForms/GuardianInfo";
import LocalGuardianInfo from "@/components/studentForms/LocalGuardianInfo";
import StudentBasicInfo from "@/components/studentForms/StudentBasicInfo";
import StudentInfo from "@/components/studentForms/StudentInfo";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import React from "react";

const steps = [
  {
    title: "Student Information",
    content: <StudentInfo />,
  },
  {
    title: "Basic Information",
    content: <StudentBasicInfo />,
  },
  {
    title: "Guardian",
    content: <GuardianInfo />,
  },
  {
    title: "Local Guardian",
    content: <LocalGuardianInfo />,
  },
];

const CreateStudent = () => {
  const handleSubmit = async (data: any) => {
    try {
      console.log(data);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div>
      <UMBreadCrumb
        items={[
          {
            label: "super_admin",
            link: "/super_admin",
          },
          {
            label: "student",
            link: "/super_admin/manage-student",
          },
          {
            label: "create",
            link: "/super_admin/manage-student/create",
          },
        ]}
      />

      <h1>This create student page</h1>
      <StepperForm
        steps={steps}
        submitHandler={(value: any) => handleSubmit(value)}
      />
    </div>
  );
};

export default CreateStudent;
