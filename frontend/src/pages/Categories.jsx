import { useEffect, useState } from "react";
import api from "../api/client";
import PageHeader from "../components/PageHeader";
import CategoryModal from "../components/CategoryModal";
import ConfirmDialog from "../components/ConfirmDialog";
import CategoryIcon from "../components/CategoryIcons";
import { EditIcon, TrashIcon } from "../components/Icons";
import { BoxIllustration } from "../components/illustrations";
import { HEX_RE } from "../utils/color";

function CategoryCard({ category, onEdit, onDelete }) {
  const color = HEX_RE.test(category.color || "") ? category.color : "#999999";
  return (
    <div className="rounded-lg bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-full"
          style={{ backgroundColor: `${color}26`, color }}
        >
          <CategoryIcon name={category.icon} size={20} />
        </span>
        <div className="flex gap-3 text-muted">
          <button type="button" aria-label={`Edit ${category.name}`} className="hover:text-primary" onClick={onEdit}>
            <EditIcon />
          </button>
          <button type="button" aria-label={`Delete ${category.name}`} className="hover:text-danger" onClick={onDelete}>
            <TrashIcon />
          </button>
        </div>
      </div>
      <h3 className="mt-3 truncate font-semibold" title={category.name}>{category.name}</h3>
      <p className="mt-1 line-clamp-2 min-h-8 text-xs text-muted">{category.description}</p>
    </div>
  );
}

function SkeletonCards() {
  return Array.from({ length: 6 }, (_, i) => (
    <div key={i} className="rounded-lg bg-white p-4 shadow-sm">
      <div className="h-10 w-10 animate-pulse rounded-full bg-gray-200" />
      <div className="mt-3 h-3 w-24 animate-pulse rounded bg-gray-200" />
      <div className="mt-2 h-3 w-full animate-pulse rounded bg-gray-100" />
    </div>
  ));
}

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const [modal, setModal] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    api
      .get("/categories/")
      .then((res) => {
        if (cancelled) return;
        setCategories(res.data);
        setError("");
      })
      .catch((err) => {
        if (cancelled) return;
        if (err.response?.status === 404) {
          setCategories([]);
          setError("");
        } else {
          setError("Couldn't load categories. Please try again.");
        }
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  const refetch = () => {
    setLoading(true);
    setRefreshKey((k) => k + 1);
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/categories/${toDelete.id}`);
      setToDelete(null);
      refetch();
    } catch {
      setToDelete(null);
      setError("Couldn't delete the category. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  const isEmpty = !loading && !error && categories.length === 0;

  return (
    <>
      <PageHeader title="Categories" actionLabel="Add category" onAction={() => setModal({ category: null })} />

      {error && (
        <div role="alert" className="mb-6 flex items-center justify-between rounded-md bg-danger px-4 py-3 text-sm text-white">
          <span>{error}</span>
          <button type="button" onClick={refetch} className="font-medium underline">Try again</button>
        </div>
      )}

      {isEmpty ? (
        <div className="flex flex-col items-center gap-4 px-6 py-24 text-center">
          <BoxIllustration />
          <p className="text-ink">
            <span className="font-medium">No categories yet.</span>
            <br />
            Create one to start tracking expenses.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {loading && <SkeletonCards />}
          {!loading &&
            categories.map((c) => (
              <CategoryCard
                key={c.id}
                category={c}
                onEdit={() => setModal({ category: c })}
                onDelete={() => setToDelete(c)}
              />
            ))}
        </div>
      )}

      {modal && (
        <CategoryModal
          category={modal.category}
          onClose={() => setModal(null)}
          onSaved={() => {
            setModal(null);
            refetch();
          }}
        />
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete category?"
          message={`This will permanently remove the '${toDelete.name}' category and all associated expenses.`}
          loading={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </>
  );
}