export default function CategoryBadge({ category }) {
  if (!category) return <span className="text-muted">-</span>;
  const color = /^#[0-9a-f]{6}$/i.test(category.color || "") ? category.color : "#6b7280";
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium text-ink"
      style={{ backgroundColor: `${color}26` }}
    >
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
      {category.name}
    </span>
  );
}