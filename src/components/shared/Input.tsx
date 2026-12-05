import {
  Controller,
  get,
  type FieldError,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import type { InputProps } from "../../types/input.types";

export function Input<
  T extends FieldValues,
  N extends FieldPath<T> = FieldPath<T>
>({
  name,
  label,
  control,
  errors,
  rules,
  onChange,
  isRequired,
  prefix,
  suffix,
  helperText,
  className = "",
  ...rest
}: InputProps<T, N>) {
  const fieldError = get(errors, name) as FieldError | undefined;
  const showRequired = isRequired ?? Boolean(rules?.required);

  return (
    <fieldset className="fieldset w-full">
      <legend className="fieldset-legend text-sm font-semibold">
        {label}
        {showRequired && <span className="text-error ml-0.5">*</span>}
      </legend>

      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field }) => (
          <label
            className={`input input-bordered flex items-center gap-2 w-full ${
              fieldError ? "input-error" : ""
            }`}
          >
            {prefix && (
              <span className="text-base-content/60 font-medium select-none">
                {prefix}
              </span>
            )}
            <input
              {...rest}
              {...field}
              value={field.value ?? ""}
              aria-invalid={Boolean(fieldError)}
              onChange={(e) => {
                field.onChange(e);
                onChange?.(e.target.value);
              }}
              className={`grow min-w-0 ${className}`}
            />
            {suffix && (
              <span className="badge badge-ghost badge-sm font-medium select-none shrink-0">
                {suffix}
              </span>
            )}
          </label>
        )}
      />

      {fieldError?.message ? (
        <p className="label text-error text-xs mt-1">{fieldError.message}</p>
      ) : helperText ? (
        <p className="label text-base-content/60 text-xs mt-1">{helperText}</p>
      ) : null}
    </fieldset>
  );
}
