import { useState, useId } from "react";

const EyeIcon = ({ off }) => (
  <svg className="block" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    {off ? (
      <>
        <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C5 20 1 12 1 12a18.5 18.5 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A9.1 9.1 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </>
    ) : (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>
    )}
  </svg>
);

const ErrorIcon = () => (
  <svg className="block" width="20" height="20" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" className="fill-danger" />
    <path d="M8 8l8 8M16 8l-8 8" stroke="white" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export default function Input({ type = "text", label, error, invalid, errorIcon, ...props }) {
  const [show, setShow] = useState(false);
  const id = useId();
  const isPassword = type === "password";
  const hasError = Boolean(error) || Boolean(invalid);
  const showErrorIcon = hasError && (isPassword ? Boolean(error) : errorIcon);

  return (
    <div>
      {label && (
        <label htmlFor={id} className="mb-1 block text-sm font-medium text-ink">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          {...props}
          type={isPassword && show ? "text" : type}
          className={`h-10 w-full rounded-md border px-3 text-sm text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-primary/30 ${
            hasError ? "border-danger bg-danger-soft" : "border-field-border bg-field"
          } ${isPassword || errorIcon ? "pr-10" : ""}`}
        />
        {(isPassword || showErrorIcon) && (
          <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center">
            {showErrorIcon ? (
              <ErrorIcon />
            ) : (
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="flex items-center justify-center text-muted hover:text-ink"
                aria-label={show ? "Hide password" : "Show password"}
              >
                <EyeIcon off={show} />
              </button>
            )}
          </div>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}