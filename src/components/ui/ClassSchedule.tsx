import { IOfferedCourseSchedule } from "@/types";
import Link from "next/link";
import React from "react";

type ClassScheduleProps = {
  data: IOfferedCourseSchedule[];
};

export default function ClassSchedule({ data }: ClassScheduleProps) {
  return (
    <>
      {data?.map((schedule: IOfferedCourseSchedule, index: number) => {
        return (
          <div
            key={index}
            style={{
              border: "1px solid #d9d9d9",
              borderRadius: "5px",
              marginBottom: "5px",
              padding: "10px",
            }}
          >
            <div>
              <b style={{ textTransform: "capitalize" }}>faculty name</b>
              <Link
                href={`/student/faculty/${schedule?.Faculty?.id}`}
                style={{ marginLeft: "20px" }}
              >
                {schedule?.Faculty?.firstName} {schedule?.Faculty?.middleName}{" "}
                {schedule?.Faculty?.lastName}
              </Link>
            </div>
            <div>
              <b style={{ textTransform: "capitalize" }}>Day</b>
              <Link href={`/`} style={{ marginLeft: "20px" }}>
                {schedule?.dayOfWeek}
              </Link>
            </div>
            <div>
              <b style={{ textTransform: "capitalize" }}>Time</b>
              <span style={{ marginLeft: "20px" }}>
                {schedule.startTime} - {schedule.endTime}
              </span>
            </div>
            <div>
              <b style={{ textTransform: "capitalize" }}>Building</b>
              <span style={{ marginLeft: "20px" }}>
                {schedule.Room.building.title}
              </span>
            </div>
            <div>
              <b style={{ textTransform: "capitalize" }}>Room</b>
              <span style={{ marginLeft: "20px" }}>{schedule.Room.title}</span>
            </div>
            <div>
              <b style={{ textTransform: "capitalize" }}>floor no</b>
              <span style={{ marginLeft: "20px" }}>{schedule.Room.floor}</span>
            </div>
          </div>
        );
      })}
    </>
  );
}
