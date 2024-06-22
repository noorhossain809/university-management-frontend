import { useAcademicSemestersQuery } from "@/redux/api/academic/academicSemesterApi";
import React from "react";
import FormSelectField, { SelectOptions } from "./FormSelectField";
import { useBuildingsQuery } from "@/redux/api/management/buildingApi";
import { useRoomsQuery } from "@/redux/api/management/roomApi";

type RoomFieldProps = {
  name: string;
  label?: string;
};

const RoomField = ({ name, label }: RoomFieldProps) => {
  const { data, isLoading } = useRoomsQuery({
    page: 1,
    limit: 100,
  });

  const rooms = data?.rooms;
  const roomsOptions = rooms?.map((room: any) => {
    return {
      label: room?.title,
      value: room?.id,
    };
  });
  return (
    <FormSelectField
      name={name}
      label={label}
      size="large"
      placeholder="Select"
      options={roomsOptions as SelectOptions[]}
    />
  );
};

export default RoomField;
