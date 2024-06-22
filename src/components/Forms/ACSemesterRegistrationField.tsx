import { useAcademicSemestersQuery } from "@/redux/api/academic/academicSemesterApi";
import React from "react";
import FormSelectField, { SelectOptions } from "./FormSelectField";
import { useSemestersRegistrationsQuery } from "@/redux/api/management/semesterRegistrationApi";

type AcademicSemesterFieldProps = {
  name: string;
  label?: string;
  onChange?: (e: any) => void;
};

const ACSemesterRegistrationField = ({
  name,
  label,
  onChange,
}: AcademicSemesterFieldProps) => {
  const { data, isLoading } = useSemestersRegistrationsQuery({
    page: 1,
    limit: 100,
  });

  const semesterRegistrations = data?.semesters;
  const academicSemesterRegistrationOptions = semesterRegistrations?.map(
    (acSemesterRegistration: any) => {
      return {
        label:
          acSemesterRegistration?.academicSemester?.title +
          "-" +
          acSemesterRegistration?.academicSemester?.year,
        value: acSemesterRegistration?.id,
      };
    }
  );
  return (
    <FormSelectField
      name={name}
      label={label}
      size="large"
      placeholder="Select"
      options={academicSemesterRegistrationOptions as SelectOptions[]}
      handleChange={onChange}
    />
  );
};

export default ACSemesterRegistrationField;
