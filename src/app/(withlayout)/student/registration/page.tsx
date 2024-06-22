"use client";

import {
  useGetMyRegistrationQuery,
  useStartMyRegistrationMutation,
} from "@/redux/api/management/semesterRegistrationApi";
import { Alert, Button } from "antd";
import { useRouter } from "next/navigation";
import React from "react";

const StudentRegistrationPage = () => {
  const { data } = useGetMyRegistrationQuery({});
  const [startMyRegistration] = useStartMyRegistrationMutation();
  console.log(data);

  const router = useRouter();

  const goToRegistrationHandler = async () => {
    if (!data?.studentSemesterRegistration) {
      try {
        await startMyRegistration({}).unwrap();
      } catch (error) {}
    }
    router.push("/student/pre-registration");
  };

  return (
    <>
      <div>
        {data?.semesterRegistration &&
        data?.semesterRegistration?.status === "ONGOING" &&
        !data?.studentSemesterRegistration?.isConfirm ? (
          <Button type="primary" danger onClick={goToRegistrationHandler}>
            Go to registration
          </Button>
        ) : (
          <div>You are not allowed to do your registration. Stay tuned.</div>
        )}
      </div>
      {!data?.semesterRegistration ||
        (data?.studentSemesterRegistration?.isConfirm && (
          <div>
            <Alert
              type="success"
              message={
                <>
                  <span>Your registration has been completed successfully</span>
                </>
              }
            />
          </div>
        ))}
    </>
  );
};

export default StudentRegistrationPage;
