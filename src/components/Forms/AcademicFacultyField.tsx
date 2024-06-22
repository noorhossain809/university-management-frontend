import { useAcademicFacultiesQuery } from "@/redux/api/academic/facultyApi";
import FormSelectField, { SelectOptions } from "./FormSelectField";

type AcademicFacultyFieldProps = {
  name: string;
  label?: string;
};

const AcademicFacultyField = ({ name, label }: AcademicFacultyFieldProps) => {
  const { data } = useAcademicFacultiesQuery({
    limit: 100,
    page: 1,
  });
  const academicFaculty = data?.academicFaculties;
  console.log("facultyyyy", academicFaculty);
  const academicFacultyOptions = academicFaculty?.map((acFaculty: any) => {
    return {
      label: acFaculty.title,
      value: acFaculty.id,
    };
  });
  return (
    <FormSelectField
      name={name}
      size="large"
      label={label}
      options={academicFacultyOptions as SelectOptions[]}
      placeholder="Select"
    />
  );
};

export default AcademicFacultyField;
