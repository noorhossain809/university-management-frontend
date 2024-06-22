import { DatePicker, DatePickerProps, Input, Select } from "antd";
import { useFormContext, Controller } from "react-hook-form";
import dayjs, { Dayjs } from "dayjs";

type IFormYearPicker = {
  name: string;
  size?: "large" | "small";
  label?: string;
  picker: "year" | "time";
};

const FormYearPicker = ({ name, size, label, picker }: IFormYearPicker) => {
  const { control } = useFormContext();
  return (
    <>
      {label ? label : null}
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <DatePicker
            defaultValue={field.value}
            value={field.value ? dayjs().year(field.value) : null}
            size={size}
            picker={picker}
            style={{ width: "100%" }}
            onChange={(_, dateString) => {
              field.onChange(dateString);
            }}
          />
        )}
      />
    </>
  );
};

export default FormYearPicker;
