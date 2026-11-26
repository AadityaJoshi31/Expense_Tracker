import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";
import PageHeader from "../components/PageHeader";
import Select from "../components/Select";
import CategoryBadge from "../components/CategoryBadge";
import Pagination from "../components/Pagination";
import ExpenseModal from "../components/ExpenseModal";
import ConfirmDialog from "../components/ConfirmDialog";
import { EditIcon, TrashIcon, WarningIcon } from "../components/icons";
import { WalletIllustration, SearchDocIllustration } from "../components/illustrations";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const THIS_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 6 }, (_, i) => THIS_YEAR - i);
const EMPTY_FILTERS = { month: "", year: "", category: "" };

const money = (v) =>
  `$${Number(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const formatDate = (d) => new Date(d).toLocaleDateString("en-GB");

function SkeletonRows() {
  return Array.from({ length: 8 }, (_, i) => (
    <tr key={i} className="border-b border-gray-100">
      {["w-20", "w-48", "w-24", "w-16", "w-12"].map((w, j) => (
        <td key={j} className={`py-4 ${j === 0 ? "px-5" : "px-3"}`}>
          <div className={`h-3 animate-pulse rounded bg-gray-200 ${w} ${j === 4 ? "ml-auto" : ""}`} />
        </td>
      ))}
    </tr>
  ));
}

export default function Expenses() {
  const [categories, setCategories] = useState([]);
  const [catsLoading, setCatsLoading] = useState(true);

  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [data, setData] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const [modal, setModal] = useState(null); // null | { expense: object | null }
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // categories (for the filter, the badges and the modal)
  useEffect(() => {
    let cancelled = false;
    api
      .get("/categories/")
      .then((res) => !cancelled && setCategories(res.data))
      .catch((err) => {
        if (!cancelled && err.response?.status === 404) setCategories([]);
      })
      .finally(() => !cancelled && setCatsLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  // expenses, refetched whenever filters, page, page size or refreshKey change
  useEffect(() => {
    let cancelled = false;
    const params = { page, limit };
    if (filters.month) params.month = filters.month;
    if (filters.year) params.year = filters.year;
    if (filters.category) params.category_id = filters.category;

    api
      .get("/expenses/", { params })
      .then((res) => {
        if (cancelled) return;
        setData(res.data);
        setError("");
      })
      .catch(() => !cancelled && setError("Couldn't load expenses. Please try again."))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [filters, page, limit, refreshKey]);

  const catById = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c])),
    [categories]
  );

  const hasFilters = Object.values(filters).some(Boolean);
  const noCategories = !catsLoading && categories.length === 0;
  const pageCount = Math.max(1, Math.ceil(data.total / limit));

  const refetch = () => {
    setLoading(true);
    setRefreshKey((k) => k + 1);
  };
  const updateFilter = (name, value) => {
    setFilters((f) => ({ ...f, [name]: value }));
    setPage(1);
    setLoading(true);
  };
  const clearFilters = () => {
    if (!hasFilters) return;
    setFilters(EMPTY_FILTERS);
    setPage(1);
    setLoading(true);
  };
  const changeLimit = (value) => {
    setLimit(Number(value));
    setPage(1);
    setLoading(true);
  };
  const goToPage = (p) => {
    if (p === page) return;
    setPage(p);
    setLoading(true);
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/expenses/${toDelete.id}`);
      setToDelete(null);
      if (data.items.length === 1 && page > 1) goToPage(page - 1);
      else refetch();
    } catch {
      setToDelete(null);
      setError("Couldn't delete the expense. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  const showSkeleton = !noCategories && (loading || catsLoading);
  const showEmpty = !noCategories && !showSkeleton && !error && data.items.length === 0;
  const showRows = !noCategories && !showSkeleton && data.items.length > 0;

  return (
    <>
      <PageHeader
        title="Expenses"
        actionLabel="Add expense"
        actionDisabled={catsLoading || noCategories}
        onAction={() => setModal({ expense: null })}
      />

      {noCategories && (
        <div className="mb-6 flex items-center gap-3 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <WarningIcon />
          <span>Create a category before adding expenses.</span>
          <Link to="/categories" className="ml-1 font-medium underline">
            Go to Categories
          </Link>
        </div>
      )}

      {error && (
        <div role="alert" className="mb-6 flex items-center justify-between rounded-md bg-danger px-4 py-3 text-sm text-white">
          <span>{error}</span>
          <button type="button" onClick={refetch} className="font-medium underline">
            Try again
          </button>
        </div>
      )}

      {/* filters */}
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <Select label="Month" value={filters.month} disabled={noCategories}
          onChange={(e) => updateFilter("month", e.target.value)}>
          <option value="">All</option>
          {MONTHS.map((m, i) => (
            <option key={m} value={i + 1}>{m}</option>
          ))}
        </Select>

        <Select label="Year" value={filters.year} disabled={noCategories}
          onChange={(e) => updateFilter("year", e.target.value)}>
          <option value="">All</option>
          {YEARS.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </Select>

        <Select label="Category" value={filters.category} disabled={noCategories}
          onChange={(e) => updateFilter("category", e.target.value)}>
          <option value="">All</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </Select>

        <button
          type="button"
          onClick={clearFilters}
          disabled={noCategories || !hasFilters}
          className="pb-2 text-sm text-primary hover:underline disabled:cursor-not-allowed disabled:text-gray-400 disabled:no-underline"
        >
          Clear filters
        </button>
      </div>

      {/* table card */}
      <div className="overflow-hidden rounded-lg bg-white shadow-sm">
        <table className="w-full table-fixed text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-left text-xs font-semibold">
              <th className="w-32 px-5 py-3">Date</th>
              <th className="px-3 py-3">Description</th>
              <th className="w-44 px-3 py-3">Category</th>
              <th className="w-32 px-3 py-3">Amount</th>
              <th className="w-24 px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {showSkeleton && <SkeletonRows />}

            {showRows &&
              data.items.map((e) => (
                <tr key={e.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                  <td className="px-5 py-3.5 text-muted">{formatDate(e.date)}</td>
                  <td className="truncate px-3 py-3.5" title={e.description}>{e.description}</td>
                  <td className="px-3 py-3.5"><CategoryBadge category={catById[e.category_id]} /></td>
                  <td className="px-3 py-3.5 font-medium">{money(e.amount)}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex justify-end gap-3 text-muted">
                      <button type="button" aria-label="Edit expense" className="hover:text-primary"
                        onClick={() => setModal({ expense: e })}>
                        <EditIcon />
                      </button>
                      <button type="button" aria-label="Delete expense" className="hover:text-danger"
                        onClick={() => setToDelete(e)}>
                        <TrashIcon />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>

        {showEmpty && !hasFilters && (
          <div className="flex flex-col items-center gap-4 px-6 py-20 text-center">
            <WalletIllustration />
            <p className="text-ink">
              No expenses yet.
              <br />
              Add your first expense.
            </p>
          </div>
        )}

        {showEmpty && hasFilters && (
          <div className="flex flex-col items-center gap-4 px-6 py-20 text-center">
            <SearchDocIllustration />
            <p className="text-ink">No expenses match these filters</p>
            <button type="button" onClick={clearFilters}
              className="h-9 rounded-md border border-field-border bg-white px-4 text-sm font-medium hover:bg-gray-50">
              Clear filters
            </button>
          </div>
        )}

        {showRows && (
          <Pagination page={page} pageCount={pageCount} limit={limit}
            onPage={goToPage} onLimit={changeLimit} />
        )}
      </div>

      {modal && (
        <ExpenseModal
          expense={modal.expense}
          categories={categories}
          onClose={() => setModal(null)}
          onSaved={() => {
            setModal(null);
            refetch();
          }}
        />
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete expense?"
          loading={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </>
  );
}