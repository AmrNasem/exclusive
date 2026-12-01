import { cn } from "@/lib/utils";

type FormFieldProps = {
  id: string;
  label?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  errorId?: string;
  children: React.ReactNode;
  className?: string;
  labelClassName?: string;
};

export function FormField({
  id,
  label,
  required,
  hint,
  error,
  errorId,
  children,
  className,
  labelClassName,
}: FormFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <label
          className={cn("text-primary font-medium", labelClassName)}
          htmlFor={id}
        >
          {label}
          {required ? <span className="text-secondary"> *</span> : null}
        </label>
      )}
      {children}
      {error ? (
        <p id={errorId} className="text-[11px] text-secondary">
          {error}
        </p>
      ) : hint ? (
        <p className="text-[11px] text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}
