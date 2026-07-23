import * as React from "react";
import { useController, Control, FieldValues, Path, RegisterOptions } from "react-hook-form";
import { Input } from "../input";

export type TRule<T extends FieldValues> = Omit<RegisterOptions<T>, "disabled" | "valueAsNumber" | "valueAsDate" | "setValueAs"> | undefined;

interface ControlledInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  rules?: TRule<T>;
  label?: string;
  placeholder?: string;
  password?: boolean;
  isNumber?: boolean;
  inputstyle?: any;
}

export function ControlledInput<T extends FieldValues>({
  name,
  control,
  rules,
  label,
  placeholder,
  password,
  isNumber,
  inputstyle,
}: ControlledInputProps<T>) {
  const { field, fieldState } = useController({ control, name, rules });

  return (
    <Input
      item={{
        text: label,
        value: (field.value as string) || "",
        onChange: field.onChange,
        error: !!fieldState.error,
        placeholder,
        isNumber,
      }}
      password={password}
      errorMessage={fieldState.error?.message}
      inputstyle={inputstyle}
    />
  );
}
