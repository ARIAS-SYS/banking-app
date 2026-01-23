import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import z from "zod";
import { LoginFormData, RegisterFormData } from "@/lib/utils";

interface CustomInputProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  placeholder: string;
  type?: string;
}

export function CustomInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
}: CustomInputProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field
          data-invalid={fieldState.invalid}
          className="flex flex-col gap-1.5"
        >
          <FieldLabel
            className="text-14 w-full max-w-70 font-medium text-gray-700"
            htmlFor={label}
          >
            {label}
          </FieldLabel>
          <Input
            {...field}
            id={label}
            aria-invalid={fieldState.invalid}
            placeholder={placeholder}
            autoComplete="off"
            className="text-16 placeholder:text-16 rounded-lg border border-gray-300 text-gray-900 placeholder:text-gray-500"
            type={name === "password" ? "password" : "text"}
          />
          {fieldState.invalid && (
            <FieldError
              className="text-12 text-red-500"
              errors={[fieldState.error]}
            />
          )}
        </Field>
      )}
    />
  );
}
