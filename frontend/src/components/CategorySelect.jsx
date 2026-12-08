import { useEffect, useRef, useState } from "react";
import CategoryBadge from "./CategoryBadge";
import { ChevronIcon } from "./Icons";

export default function CategorySelect({ label, categories, value, onChange, invalid }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const selected = categories.find((c) => String(c.id) === String(value));

  useEffect(() => {
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  return (
    <div ref={ref} className="relative">
      <span className="mb-1 block text-sm font-medium text-ink">{label}</span>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex h-10 w-full items-center justify-between rounded-md border bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-primary/30 ${
          invalid ? "border-danger bg-danger-soft" : "border-field-border"
        }`}
      >
        {selected ? <CategoryBadge category={selected} /> : <span className="text-muted">Select a category</span>}
        <span className="text-muted"><ChevronIcon /></span>
      </button>

      {open && (
        <ul role="listbox" className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md border border-gray-200 bg-white p-1 shadow-lg">
          {categories.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                role="option"
                aria-selected={String(c.id) === String(value)}
                onClick={() => {
                  onChange(String(c.id));
                  setOpen(false);
                }}
                className="flex w-full items-center rounded px-2 py-1.5 hover:bg-gray-100"
              >
                <CategoryBadge category={c} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}