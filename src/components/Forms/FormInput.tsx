import { getErrorMessageByPropertyName } from "@/utils/schema.validator";
import { Input } from "antd";
import { useFormContext, Controller } from "react-hook-form";

type IInput = {
  name: string;
  type?: string;
  size?: "small" | "large";
  value?: string | string[] | undefined;
  id?: string;
  placeholder?: string;
  validation?: object;
  label?: string;
  required?: boolean;
  disabled?: boolean;
};

const FormInput = ({
  name,
  type,
  id,
  size,
  validation,
  placeholder,
  value,
  label,
  required,
  disabled,
}: IInput) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const errorMessages = getErrorMessageByPropertyName(errors, name);
  return (
    <>
      {label ? label : null}
      {required ? <span style={{ color: "red" }}>*</span> : null}
      <Controller
        control={control}
        name={name}
        render={({ field }) =>
          type === "password" ? (
            <Input.Password
              type={type}
              size={size}
              placeholder={placeholder}
              {...field}
              value={value ? value : field.value}
            />
          ) : (
            <Input
              type={type}
              size={size}
              placeholder={placeholder}
              {...field}
              disabled={disabled}
              value={value ? value : field.value}
            />
          )
        }
      />
      <small style={{ color: "red" }}>{errorMessages}</small>
    </>
  );
};

export default FormInput;
