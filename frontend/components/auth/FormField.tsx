import { forwardRef, InputHTMLAttributes, ReactNode } from "react";

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  icon?: ReactNode;
};

const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, error, icon, id, ...rest }, ref) => {
    const fieldId = id ?? rest.name;
    return (
      <div className="space-y-1">
        <label htmlFor={fieldId} className="text-sm font-medium text-slate-950">
          {label}
        </label>
        <div className="relative">
          {icon && (
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-500 [&>svg]:h-4 [&>svg]:w-4">
              {icon}
            </span>
          )}
          <input
            ref={ref}
            id={fieldId}
            aria-invalid={!!error}
            className={`h-10 w-full rounded-xl border bg-white pr-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:shadow-md focus:ring-2 [&:-webkit-autofill]:[-webkit-box-shadow:0_0_0_1000px_white_inset] ${
              icon ? "pl-9" : "pl-3"
            } ${
              error
                ? "border-red-400 focus:ring-red-200"
                : "border-slate-300 focus:border-[#1677f2] focus:ring-blue-100"
            }`}
            {...rest}
          />
        </div>
        {error && <p className="text-xs text-red-600">{error}</p>}
      </div>
    );
  },
);

FormField.displayName = "FormField";
export default FormField;