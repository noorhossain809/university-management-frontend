"use client";

import StepperForm from "@/components/stepperForm/StepperForm";
import GuardianInfo from "@/components/studentForms/GuardianInfo";
import LocalGuardianInfo from "@/components/studentForms/LocalGuardianInfo";
import StudentBasicInfo from "@/components/studentForms/StudentBasicInfo";
import StudentInfo from "@/components/studentForms/StudentInfo";
import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import {
  useStudentQuery,
  useUpdateStudentMutation,
} from "@/redux/api/studentApi";
import { message } from "antd";

const StudentEditPage = ({ params }: { params: any }) => {
  const { id } = params;

  const { data } = useStudentQuery(id);
  console.log("data from student edit", data);

  const [updateStudent] = useUpdateStudentMutation();

  const steps = [
    {
      title: "Student Information",
      content: <StudentInfo data={data} />,
    },
    {
      title: "Basic Information",
      content: <StudentBasicInfo />,
    },
    {
      title: "Guardian Information",
      content: <GuardianInfo />,
    },
    {
      title: "Local Guardian Information",
      content: <LocalGuardianInfo />,
    },
  ];

  const handleUpdateStudent = async (values: any) => {
    const obj = { ...values };
    const file = obj["file"];
    delete obj["file"];
    const data = JSON.stringify(obj);
    console.log("data", data);
    const formData = new FormData();
    formData.append("file", file as Blob);
    formData.append("data", data);
    message.loading("Creating...");
    console.log("formData", formData);
    try {
      // const res = await updateStudent({ id, body: formData });
      // if (!!res) {
      //   message.success("Student updated successfully!");
      // }
    } catch (err: any) {
      console.error(err.message);
    }
  };

  const defaultValues = {
    student: {
      name: {
        firstName: data?.name?.firstName,
      },
    },
  };

  const base = "admin";
  return (
    <div>
      <UMBreadCrumb
        items={[
          { label: `${base}`, link: `/${base}` },
          { label: "manage-student", link: `/${base}/manage-student` },
        ]}
      />
      <h1 style={{ margin: "10px 0px" }}>Create Student</h1>
      <StepperForm
        persistKey="student-create-form"
        submitHandler={(value) => {
          handleUpdateStudent(value);
        }}
        steps={steps}
      />
    </div>
  );
};

export default StudentEditPage;
