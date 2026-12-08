import { useState } from "react";
import api from "../api/client";
import Modal from "./Modal";
import Input from "./Input";
import Button from "./Button";
import CategorySelect from "./CategorySelect";
import { InfoCircleIcon } from "./Icons";

const today = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD
const AMOUNT_RE = /^\d+(\.\d{1,2})?$/;

export default function ExpenseModal({ expense, categories, onClose, onSaved }) {
  const isEdit = Boolean(expense);
  const [form, setForm] = useState({
    amount: expense ? Number(expense.amount).toFixed(2) : "",
    description: expense?.description ?? "",
    category_id: expense ? String(expense.category_id) : "",
    date: expense ? expense.date.slice(0, 10) : today(),
  });
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState("");
  const [loading, setLoading] = useState(false);

  const hasErrors = Object.keys(errors).length > 0;

  const setField = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((prev) => {
      const { [name]: _removed, ...rest } = prev;
      return rest;
    });
    setBanner("");
  };
  const handleChange = (e) => setField(e.target.name, e.target.value);

  const validate = () => {
    const found = {};
    if (!AMOUNT_RE.test(form.amount) || Number(form.amount) <= 0) found.amount = true;
    if (!form.description.trim()) found.description = true;
    if (!form.category_id) found.category_id = true;
    if (!form.date) found.date = true;
    return found;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate();
    if (Object.keys(found).length) {
      setErrors(found);
      setBanner("Please fill in all required fields.");
      return;
    }

    const payload = {
      amount: form.amount,
      description: form.description.trim(),
      category_id: Number(form.category_id),
      date: `${form.date}T00:00:00`,
    };

    setLoading(true);
    try {
      if (isEdit) await api.patch(`/expenses/${expense.id}`, payload);
      else await api.post("/expenses/", payload);
      onSaved();
    } catch {
      setBanner("Couldn't save the expense. Please try again.");
      setLoading(false);
    }
  };

  return (
    <Modal label={isEdit ? "Edit expense" : "Add expense"} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate>
        <div className="px-8 pb-5 pt-7">
          <h2 className="text-xl font-semibold">{isEdit ? "Edit expense" : "Add expense"}</h2>

          <div className="mt-5 space-y-4">
            {banner && (
              <div role="alert" className="flex items-center gap-2 rounded-md border border-danger/40 bg-danger-soft px-3 py-2 text-sm text-danger">
                <InfoCircleIcon />
                {banner}
              </div>
            )}

            <Input
              label="Amount"
              name="amount"
              inputMode="decimal"
              placeholder="0.00"
              autoComplete="off"
              value={form.amount}
              onChange={handleChange}
              invalid={errors.amount}
              errorIcon
            />

            <div>
              <label htmlFor="description" className="mb-1 block text-sm font-medium text-ink">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={3}
                maxLength={255}
                placeholder="max 255 chars"
                value={form.description}
                onChange={handleChange}
                className={`w-full resize-y rounded-md border px-3 py-2 text-sm text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-primary/30 ${
                  errors.description ? "border-danger bg-danger-soft" : "border-field-border bg-field"
                }`}
              />
              <p className="mt-1 text-xs text-muted">(max 255 chars)</p>
            </div>

            <CategorySelect
              label="Category"
              categories={categories}
              value={form.category_id}
              onChange={(v) => setField("category_id", v)}
              invalid={errors.category_id}
            />

            <Input
              label="Date"
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              invalid={errors.date}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-gray-200 px-6 py-4">
          <Button type="button" compact onClick={onClose}>Cancel</Button>
          <Button type="submit" compact variant="primary" loading={loading} disabled={hasErrors}>
            Save
          </Button>
        </div>
      </form>
    </Modal>
  );
}