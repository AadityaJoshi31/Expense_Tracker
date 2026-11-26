export default function PageHeader({ title, actionLabel, onAction, actionDisabled }) {
  return (
    <div className="mb-8 flex items-start justify-between">
      <h1 className="text-3xl font-semibold">{title}</h1>
      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          disabled={actionDisabled}
          className="h-10 rounded-md bg-primary px-5 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}