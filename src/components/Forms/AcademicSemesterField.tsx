import { useAcademicSemestersQuery } from "@/redux/api/academic/academicSemesterApi";
import React from "react";
import FormSelectField, { SelectOptions } from "./FormSelectField";

type AcademicSemesterFieldProps = {
  name: string;
  label?: string;
};

const AcademicSemesterField = ({ name, label }: AcademicSemesterFieldProps) => {
  const { data, isLoading } = useAcademicSemestersQuery({
    page: 1,
    limit: 100,
  });

  const academicSemester = data?.academicSemesters;
  console.log("academicSemester", academicSemester);
  const academicSemesterOptions = academicSemester?.map((acSemester: any) => {
    return {
      label: acSemester?.title,
      value: acSemester?.id,
    };
  });
  return (
    <FormSelectField
      name={name}
      label={label}
      size="large"
      placeholder="Select"
      options={academicSemesterOptions as SelectOptions[]}
    />
  );
};

export default AcademicSemesterField;
