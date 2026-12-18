export default function Button({ loading, disabled, variant = "secondary", compact, children, ...props }) {
  const isDisabled = disabled || loading;

  const styles = isDisabled
    ? "cursor-not-allowed border-gray-300 bg-gray-200 text-gray-400"
    : variant === "primary"
    ? "border-primary bg-primary text-white hover:opacity-90"
    : variant === "danger"
    ? "border-danger bg-danger text-white hover:opacity-90"
    : variant === "danger-outline"
    ? "border-danger bg-white text-danger hover:bg-danger-soft"
    : "border-field-border bg-field text-ink hover:bg-gray-200";

  const size = compact ? "h-9 px-4" : "h-10 w-full";

  return (
    <button
      {...props}
      disabled={isDisabled}
      className={`${size} rounded-md border text-sm font-medium transition ${styles}`}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}