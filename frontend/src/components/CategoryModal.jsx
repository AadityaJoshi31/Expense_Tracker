import { useState } from "react";
import api from "../api/client";
import Modal from "./Modal";
import Button from "./Button";
import CategoryIcon, { ICON_NAMES } from "./CategoryIcons";
import { InfoCircleIcon } from "./Icons";
import { HEX_RE, readableText } from "../utils/color";

const DEFAULT_COLOR = "#999999";
const PRESETS = [
  "#999999", "#4CAF50", "#FFD54F", "#FFB74D", "#F26B5E", "#F48FB1", "#F06292",
  "#B388DD", "#4FA3E0", "#5CC4A8", "#3E9B7A", "#4A6FA5", "#7E57C2", "#6B7280",
];

export default function CategoryModal({ category, onClose, onSaved }) {
  const isEdit = Boolean(category);
  const [form, setForm] = useState({
    name: category?.name ?? "",
    description: category?.description ?? "",
    color: category?.color ?? DEFAULT_COLOR,
    icon: ICON_NAMES.includes(category?.icon) ? category.icon : "tag",
  });
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState("");
  const [loading, setLoading] = useState(false);

  const validColor = HEX_RE.test(form.color);
  const color = validColor ? form.color : DEFAULT_COLOR;

  const setField = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setBanner("");
  };

  const handleColorText = (e) => {
    let v = e.target.value.trim();
    if (v && !v.startsWith("#")) v = `#${v}`;
    setField("color", v.slice(0, 7));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = {};
    if (!form.name.trim()) found.name = "Name is required.";
    if (!validColor) found.color = "Use a hex color like #4CAF50.";
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(), 
      color: form.color.toUpperCase(),
      icon: form.icon,
    };

    setLoading(true);
    try {
      if (isEdit) await api.patch(`/categories/${category.id}`, payload);
      else await api.post("/categories/", payload);
      onSaved();
    } catch {
      setBanner("Couldn't save the category. Please try again.");
      setLoading(false);
    }
  };

  const fieldClass = (hasError) =>
    `w-full rounded-md border px-3 text-sm text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-primary/30 ${
      hasError ? "border-danger bg-danger-soft" : "border-field-border bg-field"
    }`;

  return (
    <Modal label={isEdit ? "Edit category" : "Add category"} onClose={onClose} width="max-w-lg">
      <form onSubmit={handleSubmit} noValidate>
        <h2 className="border-b border-gray-200 px-6 py-4 text-lg font-semibold">
          {isEdit ? "Edit category" : "Add category"}
        </h2>

        <div className="max-h-[calc(100vh-14rem)] space-y-5 overflow-y-auto overflow-x-hidden px-6 py-5">
          {banner && (
            <div role="alert" className="flex items-center gap-2 rounded-md border border-danger/40 bg-danger-soft px-3 py-2 text-sm text-danger">
              <InfoCircleIcon />
              {banner}
            </div>
          )}

          {/* live preview */}
          <div className="flex justify-center rounded-md bg-gray-100 py-3">
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium"
              style={{ backgroundColor: color, color: readableText(color) }}
            >
              <CategoryIcon name={form.icon} size={16} />
              {form.name.trim() || "New Category"}
            </span>
          </div>

          {/* name */}
          <div>
            <label htmlFor="cat-name" className="mb-1 block text-sm font-medium">Name</label>
            <input
              id="cat-name"
              value={form.name}
              maxLength={50}
              placeholder="Category name"
              onChange={(e) => setField("name", e.target.value)}
              className={`h-10 ${fieldClass(errors.name)}`}
            />
            <div className="mt-1 flex justify-between text-xs">
              <span className="text-danger">{errors.name}</span>
              <span className="text-muted">{form.name.length}/50</span>
            </div>
          </div>

          {/* description */}
          <div>
            <label htmlFor="cat-desc" className="mb-1 block text-sm font-medium">Description</label>
            <textarea
              id="cat-desc"
              rows={2}
              value={form.description}
              maxLength={255}
              placeholder="Optional description"
              onChange={(e) => setField("description", e.target.value)}
              className={`resize-y py-2 ${fieldClass(false)}`}
            />
            <p className="mt-1 text-right text-xs text-muted">{form.description.length}/255</p>
          </div>

          {/* color */}
          <div>
            <span className="mb-2 block text-sm font-medium">Color</span>

            <div className="grid w-fit grid-cols-7 gap-3 p-1">
              {PRESETS.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Color ${c}`}
                  onClick={() => setField("color", c)}
                  className={`h-7 w-7 shrink-0 rounded-full ${
                    form.color.toLowerCase() === c.toLowerCase() ? "ring-2 ring-ink ring-offset-2" : ""
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>

            <div className="mt-3 flex items-center gap-3">
              <span
                className="h-10 w-10 shrink-0 rounded-md border border-field-border"
                style={{ backgroundColor: color }}
                aria-hidden="true"
              />
              <input
                aria-label="Hex color"
                value={form.color}
                onChange={handleColorText}
                spellCheck={false}
                className={`h-10 w-32 uppercase ${fieldClass(errors.color)}`}
              />
            </div>
            {errors.color && <p className="mt-1 text-xs text-danger">{errors.color}</p>}
          </div>

          {/* icon */}
          <div>
            <span className="mb-2 block text-sm font-medium">Icon</span>
            <div className="grid grid-cols-8 gap-2">
              {ICON_NAMES.map((name) => {
                const selected = form.icon === name;
                return (
                  <button
                    key={name}
                    type="button"
                    aria-label={name}
                    aria-pressed={selected}
                    onClick={() => setField("icon", name)}
                    className={`flex h-10 items-center justify-center rounded-md border transition ${
                      selected ? "" : "border-gray-200 text-ink hover:bg-gray-50"
                    }`}
                    style={selected ? { borderColor: color, backgroundColor: `${color}26`, color } : undefined}
                  >
                    <CategoryIcon name={name} size={18} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-gray-200 px-6 py-4">
          <Button type="button" compact onClick={onClose}>Cancel</Button>
          <Button type="submit" compact variant="primary" loading={loading}>Save</Button>
        </div>
      </form>
    </Modal>
  );
}