import { useAcademicSemestersQuery } from "@/redux/api/academic/academicSemesterApi";
import React from "react";
import FormSelectField, { SelectOptions } from "./FormSelectField";
import { useBuildingsQuery } from "@/redux/api/management/buildingApi";

type BuildingFieldProps = {
  name?: string;
  label?: string;
};

const BuildingField = ({ name, label }: BuildingFieldProps) => {
  const { data, isLoading } = useBuildingsQuery({
    page: 1,
    limit: 100,
  });

  const buildings = data?.buildings;
  const buildingsOptions = buildings?.map((building: any) => {
    return {
      label: building?.title,
      value: building?.id,
    };
  });
  return (
    <FormSelectField
      name="building"
      label="building"
      size="large"
      placeholder="Select"
      options={buildingsOptions as SelectOptions[]}
    />
  );
};

export default BuildingField;
