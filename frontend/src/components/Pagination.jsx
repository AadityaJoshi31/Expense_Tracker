function pageList(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const nums = [...new Set([1, total, current - 1, current, current + 1])]
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b);
  const out = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) out.push(`gap-${n}`);
    out.push(n);
  });
  return out;
}

export default function Pagination({ page, pageCount, limit, onPage, onLimit }) {
  return (
    <div className="flex items-center justify-end gap-1 border-t border-gray-200 px-5 py-3 text-sm">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPage(page - 1)}
        className="px-2 py-1 text-muted hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
      >
        Previous
      </button>

      {pageList(page, pageCount).map((p) =>
        typeof p === "string" ? (
          <span key={p} className="px-1 text-muted">...</span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onPage(p)}
            aria-current={p === page ? "page" : undefined}
            className={`h-7 min-w-7 rounded px-2 ${
              p === page ? "bg-primary text-white" : "text-ink hover:bg-gray-100"
            }`}
          >
            {p}
          </button>
        )
      )}

      <button
        type="button"
        disabled={page >= pageCount}
        onClick={() => onPage(page + 1)}
        className="px-2 py-1 text-muted hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
      </button>

      <select
        value={limit}
        onChange={(e) => onLimit(e.target.value)}
        aria-label="Rows per page"
        className="ml-3 rounded border-0 bg-transparent py-1 text-sm text-ink outline-none"
      >
        {[10, 20, 50].map((n) => (
          <option key={n} value={n}>{n} rows per page</option>
        ))}
      </select>
    </div>
  );
}