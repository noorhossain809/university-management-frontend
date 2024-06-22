import { useAcademicFacultiesQuery } from "@/redux/api/academic/facultyApi";
import FormSelectField, { SelectOptions } from "./FormSelectField";
import { useAcademicDepartmentsQuery } from "@/redux/api/academic/academicDepartmentApi";

type AcademicFacultyFieldProps = {
  name: string;
  label?: string;
  onChange?: (e: any) => void;
};

const AcademicDepartmentField = ({
  name,
  label,
  onChange,
}: AcademicFacultyFieldProps) => {
  const { data, isLoading } = useAcademicDepartmentsQuery({
    limit: 100,
    page: 1,
  });
  const academicDepartment = data?.academicDepartments;
  const academicDepartmentsOptions = academicDepartment?.map(
    (acDepartment: any) => {
      return {
        label: acDepartment.title,
        value: acDepartment.syncId,
      };
    }
  );
  return (
    <FormSelectField
      name={name}
      size="large"
      label={label}
      options={academicDepartmentsOptions as SelectOptions[]}
      placeholder="Select"
      handleChange={onChange}
    />
  );
};

export default AcademicDepartmentField;
