import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";
import PageHeader from "../components/PageHeader";
import Input from "../components/Input";
import Button from "../components/Button";
import ConfirmDialog from "../components/ConfirmDialog";
import Toast from "../components/Toast";

export default function Profile() {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name ?? "");
  const [nameError, setNameError] = useState("");
  const [saving, setSaving] = useState(false);

  const [toast, setToast] = useState(null); // { type, message }
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const dirty = name.trim() !== (user?.name ?? "");

  const handleSave = async (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setNameError("Name is required.");
      return;
    }

    setSaving(true);
    try {
      const res = await api.patch("/users/me", { name: trimmed });
      setUser(res.data);
      setName(res.data.name);
      setToast({ type: "success", message: "Profile updated." });
    } catch {
      setToast({ type: "error", message: "Couldn't update your profile." });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete("/users/me");
      logout();
      navigate("/register", { replace: true });
    } catch {
      setDeleting(false);
      setConfirmOpen(false);
      setToast({ type: "error", message: "Couldn't delete your account." });
    }
  };

  return (
    <>
      <PageHeader title="Profile" />

      <div className="max-w-md space-y-6">
        {/* profile details */}
        <form onSubmit={handleSave} noValidate className="space-y-4 rounded-lg bg-white p-6 shadow-sm">
          <div>
            <label htmlFor="profile-name" className="mb-1 block text-sm font-medium">Name</label>
            <input
              id="profile-name"
              value={name}
              maxLength={100}
              onChange={(e) => {
                setName(e.target.value);
                setNameError("");
              }}
              className={`h-10 w-full rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 ${
                nameError ? "border-danger bg-danger-soft" : "border-field-border"
              }`}
            />
            {nameError && <p className="mt-1 text-xs text-danger">{nameError}</p>}
          </div>

          <div>
            <label htmlFor="profile-email" className="mb-1 block text-sm font-medium">Email</label>
            <input
              id="profile-email"
              value={user?.email ?? ""}
              readOnly
              className="h-10 w-full cursor-not-allowed rounded-md border border-field-border bg-field px-3 text-sm text-muted outline-none"
            />
          </div>

          <Button type="submit" variant="primary" loading={saving} disabled={!dirty}>
            Save changes
          </Button>
        </form>

        {/* danger zone */}
        <section className="rounded-lg border border-danger bg-white p-6">
          <h2 className="text-lg font-semibold">Danger Zone</h2>
          <p className="mb-4 mt-2 text-sm">Permanently remove your account and all your data.</p>
          <Button type="button" variant="danger-outline" onClick={() => setConfirmOpen(true)}>
            Delete account
          </Button>
        </section>
      </div>

      {confirmOpen && (
        <ConfirmDialog
          large
          title="Delete your account?"
          message="This action is irreversible. All your data, including expenses and categories, will be permanently deleted."
          loading={deleting}
          onConfirm={handleDelete}
          onCancel={() => setConfirmOpen(false)}
        />
      )}

      {toast && <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />}
    </>
  );
}