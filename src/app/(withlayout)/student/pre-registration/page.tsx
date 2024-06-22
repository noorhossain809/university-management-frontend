"use client";

import UMCollapse, { ItemsProps } from "@/components/ui/UMCollapse";
import {
  useConfirmMyRegistrationMutation,
  useEnrolledIntoCourseMutation,
  useMySemesterRegistrationCoursesQuery,
  useWithdrawFromCourseMutation,
} from "@/redux/api/management/semesterRegistrationApi";
import { Button, message } from "antd";
import React from "react";

const ViewPreRegistrationPage = () => {
  const { data } = useMySemesterRegistrationCoursesQuery({});
  const [enrolledIntoCourse] = useEnrolledIntoCourseMutation();
  const [withdrawFromCourse] = useWithdrawFromCourseMutation();
  const [confirmMyRegistration] = useConfirmMyRegistrationMutation();

  const handleEnrolledCourse = async ({
    offeredCourseId,
    offeredCourseSectionId,
  }: any) => {
    // console.log(offeredCourseId, offeredCourseSectionId);
    try {
      const res = await enrolledIntoCourse({
        offeredCourseId,
        offeredCourseSectionId,
      }).unwrap();
      if (res) {
        message.success(res?.message);
      }
    } catch (err) {
      message.error(err?.message);
    }
  };

  const handleWithdrawFromCourse = async ({
    offeredCourseId,
    offeredCourseSectionId,
  }: any) => {
    try {
      const res = await withdrawFromCourse({
        offeredCourseId,
        offeredCourseSectionId,
      }).unwrap();
      if (res) {
        message.success(res?.message);
      }
    } catch (err) {
      message.error(err?.message);
    }
  };

  const handleConfirmMyRegistration = async () => {
    try {
      const res = await confirmMyRegistration({}).unwrap();
      console.log(res);
      if (res) {
        message.success(res?.message);
      }
    } catch (error) {}
  };

  console.log("data from pre registration", data);

  const availableCourses: ItemsProps[] = data?.map(
    (availableCourse: any, index: number) => {
      const obj = {
        key: index,
        label: availableCourse?.course?.title,
        isTaken: availableCourse?.isTaken,
        children: (
          <table style={{ padding: "0px 10px", borderSpacing: "10px 15px" }}>
            {availableCourse?.offeredCourseSections?.map(
              (section: any, index: number) => {
                return (
                  <tr key={index}>
                    <td style={{ width: "30%" }}>
                      <span style={{ fontWeight: "bold" }}>
                        Sec - {section?.title}
                      </span>
                    </td>
                    <td style={{ width: "30%" }}>
                      <span>
                        Enrolled - {section?.currentlyEnrolledStudent}/
                        {section?.maxCapacity}
                      </span>
                    </td>

                    <td style={{ width: "35%" }}>
                      <table
                        style={{
                          border: "1px solid #d9d9d9",
                          padding: "5px 10px",
                          borderRadius: "5px",
                        }}
                      >
                        <th
                          style={{
                            textAlign: "center",
                            borderBottom: "1px solid black",
                            textTransform: "capitalize",
                          }}
                          colSpan={3}
                        >
                          class schedule
                        </th>
                        {section?.offeredCourseClassSchedules?.map(
                          (el: any, index: number) => {
                            return (
                              <tr key={index} style={{ width: "30%" }}>
                                <td
                                  style={{
                                    fontWeight: 700,
                                    marginRight: "10px",
                                    textTransform: "capitalize",
                                    textAlign: "right",
                                  }}
                                >
                                  {el?.dayOfWeek}
                                </td>
                                <td
                                  style={{
                                    textAlign: "left",
                                    padding: "0px 10px",
                                  }}
                                >
                                  {el?.startTime} - {el?.endTime}
                                </td>
                              </tr>
                            );
                          }
                        )}
                      </table>
                    </td>

                    <td style={{ width: "30%" }}>
                      {availableCourse?.isTaken && section?.isTaken ? (
                        <Button
                          type="primary"
                          danger
                          onClick={() =>
                            handleWithdrawFromCourse({
                              offeredCourseId: availableCourse?.id,
                              offeredCourseSectionId: section?.id,
                            })
                          }
                        >
                          Withdraw
                        </Button>
                      ) : (
                        <Button
                          type="primary"
                          onClick={() =>
                            handleEnrolledCourse({
                              offeredCourseId: availableCourse?.id,
                              offeredCourseSectionId: section?.id,
                            })
                          }
                        >
                          Enroll
                        </Button>
                      )}
                    </td>
                  </tr>
                );
              }
            )}
          </table>
        ),
      };
      return obj;
    }
  );

  console.log(availableCourses);

  const onChange = () => {
    console.log("");
  };

  const isAtLeastOneCourseTaken =
    availableCourses?.filter((el: ItemsProps) => el?.isTaken === true).length >
    0
      ? true
      : false;
  return (
    <div>
      <h1>pre registration</h1>
      <UMCollapse
        items={availableCourses}
        onChange={onChange}
        defaultActiveKey={availableCourses?.map((item) => item.key)}
      />
      {isAtLeastOneCourseTaken && (
        <div style={{ margin: "15px 0px" }}>
          <Button type="primary" onClick={handleConfirmMyRegistration}>
            Confirm Registration
          </Button>
        </div>
      )}
    </div>
  );
};

export default ViewPreRegistrationPage;
