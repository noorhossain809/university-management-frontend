import { DatePicker, DatePickerProps, Input, Select } from "antd";
import { useFormContext, Controller } from "react-hook-form";
import dayjs, { Dayjs } from "dayjs";

type IFormDatePicker = {
  onChange?: (value1: Dayjs | null, value2: string) => void;
  name: string;
  size?: "large" | "small";
  label?: string;
  value?: Dayjs;
};

const FormDatePicker = ({ name, size, label, onChange }: IFormDatePicker) => {
  const { control, setValue } = useFormContext();

  const handleOnChange: DatePickerProps["onChange"] = (date, dateString) => {
    onChange ? onChange(date, dateString) : null;
    setValue(name, date);
  };
  return (
    <>
      {label ? label : null}
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <DatePicker
            defaultValue={dayjs(field.value) || Date.now()}
            size={size}
            onChange={handleOnChange}
            style={{ width: "100%" }}
          />
        )}
      />
    </>
  );
};

export default FormDatePicker;
