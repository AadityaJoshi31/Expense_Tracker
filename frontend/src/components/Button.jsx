export default function Button({ loading, disabled, children, ...props }) {
  const isDisabled = disabled || loading;
  return (
    <button
      {...props}
      disabled={isDisabled}
      className={`h-10 w-full rounded-md border text-sm font-medium transition ${
        isDisabled
          ? "cursor-not-allowed border-gray-300 bg-gray-200 text-gray-400"
          : "border-field-border bg-field text-ink hover:bg-gray-200"
      }`}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}