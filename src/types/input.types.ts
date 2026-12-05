import type { InputHTMLAttributes } from "react";
import type {
  Control,
  FieldErrors,
  FieldPath,
  FieldValues,
  RegisterOptions,
} from "react-hook-form";

export interface InputProps<
  T extends FieldValues,
  N extends FieldPath<T> = FieldPath<T>
> extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "name" | "onChange" | "value"
  > {
  name: N;
  label: string;
  control: Control<T>;
  errors: FieldErrors<T>;
  rules?: RegisterOptions<T, N>;
  onChange?: (val: string) => void;
  isRequired?: boolean;
  prefix?: string;
  suffix?: string;
  helperText?: string;
}
