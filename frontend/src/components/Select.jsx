import { useId } from "react";
import { ChevronIcon } from "./Icons";

export default function Select({ label, error, fullWidth, children, ...props }) {
  const id = useId();
  return (
    <div className={fullWidth ? "w-full" : ""}>
      {label && (
        <label htmlFor={id} className={`mb-1 block ${fullWidth ? "text-sm font-medium text-ink" : "text-xs text-muted"}`}>
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={id}
          {...props}
          className={`h-10 appearance-none rounded-md border bg-white pl-3 pr-9 text-sm text-ink outline-none focus:ring-2 focus:ring-primary/30 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400 ${
            fullWidth ? "w-full" : "min-w-32"
          } ${error ? "border-danger bg-danger-soft" : "border-field-border"}`}
        >
          {children}
        </select>
        <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted">
          <ChevronIcon />
        </span>
      </div>
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}