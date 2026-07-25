import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Search } from "lucide-react";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../../api/adminApi";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: "", icon: "" });
  const [submitting, setSubmitting] = useState(false);

  // Delete confirm state
  const [deletingId, setDeletingId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    setLoading(true);
    setError("");
    const response = await getCategories();

    if (response.success) {
      setCategories(response.data);
    } else {
      setError(response.message || "Failed to load categories.");
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError("Category name is required.");
      return;
    }

    setSubmitting(true);
    setError("");

    let response;
    if (editingId) {
      response = await updateCategory(editingId, {
        name: formData.name.trim(),
        icon: formData.icon || null,
      });
    } else {
      response = await createCategory({
        name: formData.name.trim(),
        icon: formData.icon || null,
      });
    }

    setSubmitting(false);

    if (response.success) {
      await loadCategories();
      resetForm();
    } else {
      setError(response.message || "Failed to save category.");
    }
  };

  const handleEdit = (category) => {
    setEditingId(category._id);
    setFormData({ name: category.name, icon: category.icon || "" });
    setShowForm(true);
    setError("");
  };

  const handleDelete = async (id) => {
    setDeleting(true);
    setError("");
    const response = await deleteCategory(id);
    setDeleting(false);
    setDeletingId(null);

    if (response.success) {
      await loadCategories();
    } else {
      setError(response.message || "Failed to delete category.");
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ name: "", icon: "" });
    setError("");
  };

  const cancelDelete = () => {
    setDeletingId(null);
  };

  // Filter categories by search
  const filteredCategories = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  // Shared styles
  const inputClass =
    "w-full rounded-md border border-ink/15 px-3 py-2 text-sm text-ink " +
    "focus:outline-none focus:ring-2 focus:ring-brass/40 focus:border-brass transition-colors";

  const labelClass =
    "block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 mb-1.5";

  if (loading && categories.length === 0) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-full border-2 border-brass/30 border-t-brass animate-spin" />
          <p className="font-mono text-sm tracking-wide text-ink/50">
            Loading categories…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-parchment font-body">
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass mb-2">
              Admin Console
            </p>
            <h1 className="font-display text-3xl font-medium text-ink">
              Manage Categories
            </h1>
            <p className="text-ink/60 mt-1 text-sm">
              {filteredCategories.length} category
              {filteredCategories.length === 1 ? "" : "ies"} found
            </p>
          </div>

          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="inline-flex items-center gap-2 bg-brass hover:bg-brass-dark text-white
            px-5 py-2.5 rounded-md font-display font-medium tracking-wide
            shadow-[0_10px_25px_-8px_rgba(184,134,59,0.5)] transition-all hover:-translate-y-0.5
            focus-visible:ring-2 focus-visible:ring-brass focus-visible:outline-none"
          >
            <Plus size={16} strokeWidth={2.5} />
            Add Category
          </button>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mb-4 bg-rust/10 border border-rust/20 rounded-md p-3 text-rust font-body text-sm flex items-center justify-between">
            <span>{error}</span>
            <button onClick={() => setError("")} className="text-rust/70 hover:text-rust">
              <X size={16} />
            </button>
          </div>
        )}

        {/* Search Bar */}
        <div className="bg-white rounded-lg border border-ink/[0.06] p-4 mb-6 shadow-[0_4px_12px_-8px_rgba(27,36,48,0.1)]">
          <div className="max-w-sm">
            <label className={labelClass}>Search Categories</label>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-2.5 text-ink/30" />
              <input
                type="text"
                placeholder="Search by name…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`${inputClass} pl-9`}
              />
            </div>
          </div>
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <div className="bg-white rounded-lg border border-ink/[0.06] p-6 mb-6 shadow-[0_10px_30px_-15px_rgba(27,36,48,0.15)]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-medium text-ink">
                {editingId ? "Edit Category" : "Add New Category"}
              </h2>
              <button
                onClick={resetForm}
                className="text-ink/40 hover:text-ink transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className={labelClass}>Category Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g., Laptop, Phone, Wallet…"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Icon (optional)</label>
                  <input
                    type="text"
                    value={formData.icon}
                    onChange={(e) =>
                      setFormData({ ...formData, icon: e.target.value })
                    }
                    placeholder="📱 or emoji"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-brass hover:bg-brass-dark text-white px-5 py-2 rounded-md
                  font-display font-medium transition disabled:opacity-50
                  focus-visible:ring-2 focus-visible:ring-brass focus-visible:outline-none"
                >
                  {submitting
                    ? editingId
                      ? "Updating…"
                      : "Creating…"
                    : editingId
                    ? "Update Category"
                    : "Create Category"}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="border border-ink/15 text-ink/60 hover:text-ink px-5 py-2 rounded-md
                  font-mono text-xs uppercase tracking-wide transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Categories List */}
        {filteredCategories.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-ink/15 rounded-lg bg-white/40">
            <p className="font-display text-xl text-ink/70 mb-1">
              {search ? "No categories match your search" : "No categories yet"}
            </p>
            <p className="text-sm text-ink/45">
              {search
                ? "Try adjusting your search terms."
                : "Click 'Add Category' to create your first one."}
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-ink/[0.06] overflow-hidden shadow-[0_10px_30px_-15px_rgba(27,36,48,0.15)]">
            <table className="w-full">
              <thead className="bg-panel border-b border-ink/10">
                <tr>
                  <th className="text-left font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 px-6 py-3">
                    Icon
                  </th>
                  <th className="text-left font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 px-6 py-3">
                    Name
                  </th>
                  <th className="text-left font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 px-6 py-3">
                    Status
                  </th>
                  <th className="text-left font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 px-6 py-3">
                    Created
                  </th>
                  <th className="text-right font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 px-6 py-3">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/5">
                {filteredCategories.map((category) => {
                  const isDeleting = deletingId === category._id;

                  return (
                    <tr
                      key={category._id}
                      className="hover:bg-ink/[0.02] transition-colors"
                    >
                      <td className="px-6 py-3.5">
                        <span className="text-2xl">{category.icon || "📦"}</span>
                      </td>
                      <td className="px-6 py-3.5">
                        <p className="font-body text-sm text-ink font-medium">
                          {category.name}
                        </p>
                      </td>
                      <td className="px-6 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wide ${
                            category.isActive !== false
                              ? "bg-moss/10 text-moss"
                              : "bg-ink/5 text-ink/40"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              category.isActive !== false
                                ? "bg-moss"
                                : "bg-ink/30"
                            }`}
                          />
                          {category.isActive !== false ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="px-6 py-3.5">
                        <p className="font-mono text-[10px] text-ink/40">
                          {new Date(category.createdAt).toLocaleDateString()}
                        </p>
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        {isDeleting ? (
                          <div className="flex items-center justify-end gap-3">
                            <span className="font-body text-xs text-ink/60">
                              Delete "{category.name}"?
                            </span>
                            <button
                              onClick={cancelDelete}
                              disabled={deleting}
                              className="font-mono text-[10px] uppercase tracking-wide text-ink/50 hover:text-ink transition-colors disabled:opacity-50"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => handleDelete(category._id)}
                              disabled={deleting}
                              className="font-mono text-[10px] uppercase tracking-wide text-white bg-rust hover:bg-rust/80 rounded px-2.5 py-1 transition-opacity disabled:opacity-50"
                            >
                              {deleting ? "Deleting…" : "Yes, delete"}
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleEdit(category)}
                              className="px-2.5 py-1 rounded font-mono text-[9px] uppercase tracking-wide
                              bg-ink/5 hover:bg-ink/10 text-ink/60 hover:text-ink transition-colors
                              focus-visible:ring-2 focus-visible:ring-brass focus-visible:outline-none"
                            >
                              <Pencil size={13} className="inline mr-1" />
                              Edit
                            </button>
                            <button
                              onClick={() => setDeletingId(category._id)}
                              className="px-2.5 py-1 rounded font-mono text-[9px] uppercase tracking-wide
                              bg-ink/5 hover:bg-rust/10 text-ink/60 hover:text-rust transition-colors
                              focus-visible:ring-2 focus-visible:ring-rust focus-visible:outline-none"
                            >
                              <Trash2 size={13} className="inline mr-1" />
                              Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer reference */}
        <p className="mt-8 text-center font-mono text-[9px] uppercase tracking-[0.15em] text-ink/30">
          Category Management · {new Date().toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}

export default Categories;