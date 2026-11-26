export default function PageHeader({ title, actionLabel, onAction }) {
  return (
    <div className="mb-8 flex items-start justify-between">
      <h1 className="text-3xl font-semibold">{title}</h1>
      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className="h-10 rounded-md bg-primary px-5 text-sm font-medium text-white transition hover:opacity-90"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}