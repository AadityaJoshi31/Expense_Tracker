export default function Button({ loading, disabled, variant = "secondary", children, ...props }) {
  const isDisabled = disabled || loading;

  const styles = isDisabled
    ? "cursor-not-allowed border-gray-300 bg-gray-200 text-gray-400"
    : variant === "primary"
    ? "border-primary bg-primary text-white hover:opacity-90"
    : variant === "danger"
    ? "border-danger bg-danger text-white hover:opacity-90"
    : "border-field-border bg-field text-ink hover:bg-gray-200";

  return (
    <button
      {...props}
      disabled={isDisabled}
      className={`h-10 w-full rounded-md border text-sm font-medium transition ${styles}`}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}