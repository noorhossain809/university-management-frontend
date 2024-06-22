import FormSelectField, { SelectOptions } from "./FormSelectField";
import {
  useFacultiesQuery,
  useGetCoreFacultiesQuery,
} from "@/redux/api/facultyApi";

type CoreFacultyFieldProps = {
  name: string;
  label?: string;
};

const CoreFacultyField = ({ name, label }: CoreFacultyFieldProps) => {
  const { data, isLoading } = useGetCoreFacultiesQuery({
    page: 1,
    limit: 100,
  });

  const faculties = data?.faculties;
  const facultiesOptions = faculties?.map((faculty: any) => {
    return {
      label:
        faculty?.firstName +
        " " +
        faculty?.middleName +
        " " +
        faculty?.lastName,
      value: faculty?.id,
    };
  });
  return (
    <FormSelectField
      name={name}
      label={label}
      size="large"
      placeholder="Select"
      options={facultiesOptions as SelectOptions[]}
    />
  );
};

export default CoreFacultyField;
