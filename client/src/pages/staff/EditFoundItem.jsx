import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getFoundItemById, updateFoundItem } from "../../api/foundItemApi";
import CategorySelect from "../../components/common/CategorySelect";

// Same "Claim Ticket" theme — see THEME.md / CreateFoundItem.jsx
//
// Unlike Create, this form does NOT touch receivedDate or receivedBy —
// those record who originally logged the item and when, and editing the
// item's details later shouldn't rewrite that history. Only the fields
// below are sent on submit.


const emptyForm = {
  title: "",
  category: "",
  customCategory: "",
  brand: "",
  color: "",
  foundArea: "",
  foundDate: "",
  foundBy: "",
  rackNumber: "",
  description: "",
};

// datetime-local inputs need "YYYY-MM-DDTHH:mm", not a full ISO string
const toDatetimeLocal = (isoString) => {
  if (!isoString) return "";
  const date = new Date(isoString);
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours(),
  )}:${pad(date.getMinutes())}`;
};

function EditFoundItem() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    loadItem();
  }, [id]);

  const loadItem = async () => {
    setLoading(true);
    const response = await getFoundItemById(id);

    if (!response || !response.data) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    const item = response.data;
    const isKnownCategory = CATEGORIES.includes(item.category);

    setForm({
      title: item.title || "",
      category: isKnownCategory ? item.category : "Other",
      customCategory: isKnownCategory ? "" : item.category || "",
      brand: item.brand || "",
      color: item.color || "",
      foundArea: item.foundArea || "",
      foundDate: toDatetimeLocal(item.foundDate),
      foundBy: item.foundBy || "",
      rackNumber: item.rackNumber || "",
      description: item.description || "",
    });
    setLoading(false);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const finalCategory =
      form.category === "Other" ? form.customCategory : form.category;

    const payload = {
      title: form.title,
      category: finalCategory,
      brand: form.brand,
      color: form.color,
      foundArea: form.foundArea,
      foundDate: form.foundDate,
      foundBy: form.foundBy,
      rackNumber: form.rackNumber,
      description: form.description,
    };

    const response = await updateFoundItem(id, payload);
    setSubmitting(false);

    if (response.success) {
      navigate("/found-items");
    } else {
      setError(
        response.message ||
          "Could not save changes. Please check the fields and try again.",
      );
    }
  };

  const inputClass =
    "w-full border border-ink/15 rounded-md px-4 py-2.5 bg-white text-sm text-ink " +
    "placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-brass/40 focus:border-brass transition-colors";

  const labelClass =
    "block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 mb-1.5";

  if (loading) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 font-body">
          <div className="h-10 w-10 rounded-full border-2 border-brass/30 border-t-brass animate-spin" />
          <p className="text-sm tracking-wide text-ink/50 font-mono">
            Loading item…
          </p>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen bg-parchment flex flex-col items-center justify-center text-center px-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass mb-3">
          Not Found
        </p>
        <h1 className="font-display text-3xl font-medium text-ink mb-2">
          This item doesn't exist
        </h1>
        <button
          onClick={() => navigate("/found-items")}
          className="mt-4 font-mono text-xs uppercase tracking-wide text-brass hover:text-brass-dark"
        >
          ← Back to Found Items
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-parchment py-12 font-body">
      <div className="max-w-2xl mx-auto px-6">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-ink/60 hover:text-brass transition-colors"
        >
          ← Back
        </button>

        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass mb-2">
          Staff Console
        </p>
        <h1 className="font-display text-4xl font-medium text-ink mb-1">
          Edit Found Item
        </h1>
        <p className="text-ink/50 text-sm mb-8">
          Received date and receiving staff stay unchanged.
        </p>

        <div className="bg-white rounded-lg border border-ink/[0.06] shadow-[0_20px_50px_-15px_rgba(27,36,48,0.25)] p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div
                role="alert"
                className="rounded-md border border-rust/25 bg-rust/10 text-rust text-sm px-4 py-2.5"
              >
                {error}
              </div>
            )}

            <div>
              <label htmlFor="title" className={labelClass}>
                Title
              </label>
              <input
                id="title"
                type="text"
                name="title"
                placeholder="e.g. Black Leather Wallet"
                value={form.title}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div>
                <label htmlFor="category" className={labelClass}>
                  Category
                </label>
                {/* After: dynamic CategorySelect */}
                <CategorySelect
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="All Categories"
                  className={selectClass}
                />
              </div>

              <div>
                <label htmlFor="brand" className={labelClass}>
                  Brand
                </label>
                <input
                  id="brand"
                  type="text"
                  name="brand"
                  placeholder="Optional"
                  value={form.brand}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            {form.category === "Other" && (
              <div>
                <label htmlFor="customCategory" className={labelClass}>
                  Specify Category
                </label>
                <input
                  id="customCategory"
                  type="text"
                  name="customCategory"
                  placeholder="Enter category"
                  value={form.customCategory}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-5">
              <div>
                <label htmlFor="color" className={labelClass}>
                  Color
                </label>
                <input
                  id="color"
                  type="text"
                  name="color"
                  value={form.color}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="foundArea" className={labelClass}>
                  Found Area
                </label>
                <input
                  id="foundArea"
                  type="text"
                  name="foundArea"
                  placeholder="e.g. Seminar Hall"
                  value={form.foundArea}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="foundDate" className={labelClass}>
                Found Date
              </label>
              <input
                id="foundDate"
                type="datetime-local"
                name="foundDate"
                value={form.foundDate}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div>
                <label htmlFor="foundBy" className={labelClass}>
                  Finder Name / ID
                </label>
                <input
                  id="foundBy"
                  type="text"
                  name="foundBy"
                  placeholder="e.g. Rahul Patel, Security Guard, S230178"
                  value={form.foundBy}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="rackNumber" className={labelClass}>
                  Rack Number
                </label>
                <input
                  id="rackNumber"
                  type="text"
                  name="rackNumber"
                  placeholder="Optional"
                  value={form.rackNumber}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="description" className={labelClass}>
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={4}
                placeholder="Any distinguishing details…"
                value={form.description}
                onChange={handleChange}
                required
                className={`${inputClass} resize-none`}
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex-1 border border-ink/15 text-ink/70 hover:bg-ink/[0.04] py-3 rounded-md
                font-mono text-xs uppercase tracking-wide transition-colors"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="flex-[2] bg-brass hover:bg-brass-dark text-white py-3 rounded-md
                font-display font-medium tracking-wide shadow-[0_10px_25px_-8px_rgba(184,134,59,0.5)]
                transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0
                focus:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2"
              >
                {submitting ? "Saving…" : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditFoundItem;
