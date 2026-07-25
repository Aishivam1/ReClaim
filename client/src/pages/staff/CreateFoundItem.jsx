import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createFoundItem } from "../../api/foundItemApi";
import CategorySelect from "../../components/common/CategorySelect";

// Same "Claim Ticket" theme — see THEME.md
//
// Found Date, Received Date, and Received By are no longer entered by
// staff — they're generated automatically on submit (see handleSubmit):
//   - foundDate / receivedDate → current timestamp
//   - receivedBy → the logged-in staff member's name from localStorage
//
// NOTE: receivedBy uses `user.name` because the User model currently has
// no dedicated staffId/employeeId field. If you add one later, swap
// `user.name` below for `user.staffId`.
//
// No photo field yet — image stays optional on the model, add a field
// here later without touching anything else.

const initialForm = {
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

function CreateFoundItem() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (!user) {
      setError("Your session has expired. Please log in again.");
      return;
    }

    setSubmitting(true);

    const now = new Date().toISOString();

    const finalCategory =
      form.category === "Other" ? form.customCategory : form.category;

    const payload = {
      ...form,
      category: finalCategory,
      receivedDate: now,
      receivedBy: user.userId,
    };

    const response = await createFoundItem(payload);
    setSubmitting(false);

    if (response.success) {
      navigate("/found-items");
    } else {
      setError(
        response.message ||
          "Could not log this item. Please check the fields and try again.",
      );
    }
  };

  const inputClass =
    "w-full border border-ink/15 rounded-md px-4 py-2.5 bg-white text-sm text-ink " +
    "placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-brass/40 focus:border-brass transition-colors";

  const labelClass =
    "block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 mb-1.5";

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
          Log Found Item
        </h1>
        <p className="text-ink/50 text-sm mb-8">
          Date, time, and receiving staff are recorded automatically.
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
                <CategorySelect
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="Select category"
                  required
                  className={inputClass}
                />
              </div>
              {form.category === "Other" && (
                <div className="mt-5">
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

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-brass hover:bg-brass-dark text-white py-3 rounded-md
              font-display font-medium tracking-wide shadow-[0_10px_25px_-8px_rgba(184,134,59,0.5)]
              transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0
              focus:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2"
            >
              {submitting ? "Logging item…" : "Log Found Item"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateFoundItem;
