import { useState } from "react";
import api from "../api/client";
import Modal from "./Modal";
import Input from "./Input";
import Select from "./Select";
import Button from "./Button";

const today = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

export default function ExpenseModal({ expense, categories, onClose, onSaved }) {
  const isEdit = Boolean(expense);
  const [form, setForm] = useState({
    amount: expense ? String(Number(expense.amount)) : "",
    description: expense?.description ?? "",
    category_id: expense ? String(expense.category_id) : "",
    date: expense ? expense.date.slice(0, 10) : today(),
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setServerError("");
  };

  const validate = () => {
    const found = {};
    if (!(Number(form.amount) > 0)) found.amount = "Enter an amount greater than 0.";
    if (!form.description.trim()) found.description = "Description is required.";
    if (!form.category_id) found.category_id = "Choose a category.";
    if (!form.date) found.date = "Choose a date.";
    return found;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate();
    if (Object.keys(found).length) {
      setErrors(found);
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
      setServerError("Couldn't save the expense. Please try again.");
      setLoading(false);
    }
  };

  return (
    <Modal title={isEdit ? "Edit expense" : "Add expense"} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {serverError && (
          <div role="alert" className="rounded-md bg-danger px-3 py-2 text-sm text-white">
            {serverError}
          </div>
        )}

        <Input label="Amount" name="amount" type="number" min="0" step="0.01" placeholder="0.00"
          value={form.amount} onChange={handleChange} error={errors.amount} />

        <Input label="Description" name="description" maxLength={255} placeholder="What was it for?"
          value={form.description} onChange={handleChange} error={errors.description} />

        <Select label="Category" name="category_id" fullWidth
          value={form.category_id} onChange={handleChange} error={errors.category_id}>
          <option value="">Select a category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </Select>

        <Input label="Date" name="date" type="date"
          value={form.date} onChange={handleChange} error={errors.date} />

        <div className="grid grid-cols-2 gap-3 pt-2">
          <Button type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="primary" loading={loading}>Save</Button>
        </div>
      </form>
    </Modal>
  );
}