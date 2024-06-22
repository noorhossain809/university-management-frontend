import { Input, Select } from "antd";
import { useFormContext, Controller } from "react-hook-form";

export type SelectOptions = {
  label: string;
  value: string;
};
type SelectInputType = {
  options: SelectOptions[];
  name: string;
  size?: "large" | "small";
  placeholder?: string;
  defaultValue?: SelectOptions;
  handleChange?: (el: string) => void;
  label?: string;

  value?: string | string[] | undefined;
};

const FormMultiSelectField = ({
  name,
  size,
  placeholder,
  defaultValue,
  label,
  options,
  value,
  handleChange,
}: SelectInputType) => {
  const { control } = useFormContext();
  return (
    <>
      {label ? label : null}
      <Controller
        control={control}
        name={name}
        render={({ field: { value, onChange } }) => (
          <Select
            onChange={handleChange ? handleChange : onChange}
            style={{ width: "100%" }}
            options={options}
            size={size}
            value={value}
            placeholder={placeholder}
            allowClear
            mode="multiple"
          />
        )}
      />
    </>
  );
};

export default FormMultiSelectField;
