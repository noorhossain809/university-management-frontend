import { Input, Select } from "antd";
import { useFormContext, Controller } from "react-hook-form";
import FormMultiSelectField from "./FormMultiSelectField";
import { useCoursesQuery } from "@/redux/api/management/courseApi";
import { ICourse } from "@/types";
import { SelectOptions } from "./FormSelectField";

export type MultiSelectProps = {
  label: string;
  name: string;
  size: "small" | "large";
};

const OfferedCoursesField = ({ label, name, size }: MultiSelectProps) => {
  const { data, isLoading } = useCoursesQuery({ page: 1, limit: 100 });

  const courses = data?.courses;
  const coursesOptions = courses?.map((course: ICourse) => {
    return {
      label: course?.title,
      value: course?.id,
    };
  });
  return (
    <>
      <FormMultiSelectField
        label={label}
        name={name}
        size={size}
        placeholder="Select"
        options={coursesOptions as SelectOptions[]}
      />
    </>
  );
};

export default OfferedCoursesField;
