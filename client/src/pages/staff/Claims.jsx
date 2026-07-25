import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import StatusBadge from "../../components/common/StatusBadge";
import ItemImage from "../../components/common/ItemImage";
import { getFoundItems } from "../../api/foundItemApi";
import CategorySelect from "../../components/common/CategorySelect";
// Same "Claim Ticket" theme — see THEME.md

function Claims() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);

  // Toolbar filters (same as FoundItems)
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState(""); // "" = All statuses
  const [sort, setSort] = useState("");

  // Load claims when filters or page change
  useEffect(() => {
    loadClaims();
  }, [search, category, status, sort, page]);

  const loadClaims = async () => {
    setLoading(true);

    const params = {
      search,
      category,
      sort,
      page,
    };

    // Only add status if not empty
    if (status) {
      params.status = status;
    }

    const response = await getFoundItems(params);

    if (response.success) {
      // Filter out items without claimDetails (i.e., FOUND with no claim)
      // If status filter is applied, we trust it, otherwise filter client‑side
      let filtered = response.data;
      if (!status) {
        filtered = response.data.filter(
          (item) =>
            item.claimDetails &&
            (item.status === "VERIFICATION_PENDING" ||
              item.status === "CLAIM_APPROVED" ||
              item.status === "DELIVERED"),
        );
      }
      setItems(filtered);
      setTotalPages(response.totalPages || 1);
    }

    setLoading(false);
  };

  // Shared styles (same as FoundItems)
  const selectClass =
    "w-full border border-ink/15 rounded-md px-3 py-2 bg-white text-sm text-ink " +
    "focus:outline-none focus:ring-2 focus:ring-brass/40 focus:border-brass transition-colors";

  const labelClass =
    "block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 mb-1.5";

  const user = JSON.parse(localStorage.getItem("user"));
  const isStaff = user?.role === "STAFF" || user?.role === "ADMIN";

  return (
    <div className="min-h-screen bg-parchment font-body">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass mb-2">
              Staff Console · Claims
            </p>
            <h1 className="font-display text-3xl font-semibold text-ink">
              Claim Management
            </h1>
            <p className="text-ink/60 mt-1 text-sm">
              {items.length} claim{items.length === 1 ? "" : "s"} found
            </p>
          </div>
        </div>

        {/* Toolbar — identical to FoundItems */}
        <div className="bg-white rounded-lg shadow-[0_10px_30px_-15px_rgba(27,36,48,0.2)] border border-ink/[0.06] p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            <div className="md:col-span-1">
              <label className={labelClass}>Search</label>
              <input
                type="text"
                placeholder="Title, student name, ID…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={selectClass}
              />
            </div>

            <div>
              <label className={labelClass}>Category</label>
              {/* After: dynamic CategorySelect */}
              <CategorySelect
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="All Categories"
                className={selectClass}
              />
            </div>

            <div>
              <label className={labelClass}>Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className={selectClass}
              >
                <option value="">All Status</option>
                <option value="VERIFICATION_PENDING">
                  Verification Pending
                </option>
                <option value="CLAIM_APPROVED">Approved</option>
                <option value="DELIVERED">Delivered</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Sort By</label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className={selectClass}
              >
                <option value="">Default</option>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 gap-3">
            <div className="h-10 w-10 rounded-full border-2 border-brass/30 border-t-brass animate-spin" />
            <p className="font-mono text-sm tracking-wide text-ink/50">
              Loading claims…
            </p>
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-ink/15 rounded-lg bg-white/40">
            <p className="font-display text-xl text-ink/70 mb-1">
              No claims match this search
            </p>
            <p className="text-sm text-ink/45">
              Try clearing a filter or check back later.
            </p>
          </div>
        ) : (
          <>
            {/* Cards */}
            <div className="space-y-4">
              {items.map((item) => (
                <ClaimCard key={item._id} item={item} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-6 mt-10">
                <button
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                  className="px-5 py-2 rounded-md border border-ink/15 text-ink text-sm font-medium
                  bg-white hover:border-brass hover:text-brass transition-colors
                  disabled:opacity-40 disabled:hover:border-ink/15 disabled:hover:text-ink"
                >
                  ← Previous
                </button>

                <span className="font-mono text-xs uppercase tracking-[0.15em] text-ink/50">
                  Page {page} of {totalPages}
                </span>

                <button
                  disabled={page === totalPages}
                  onClick={() => setPage(page + 1)}
                  className="px-5 py-2 rounded-md bg-brass hover:bg-brass-dark text-white text-sm font-medium
                  transition-colors disabled:opacity-40"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// -------------- ClaimCard (unchanged, kept as is) --------------
function ClaimCard({ item }) {
  return (
    <div
      className="flex items-center gap-5 bg-white rounded-xl border border-ink/[0.06] p-4
      shadow-[0_10px_25px_-15px_rgba(27,36,48,0.2)]
      hover:shadow-[0_16px_35px_-15px_rgba(184,134,59,0.3)]
      hover:-translate-y-0.5
      transition-all duration-300"
    >
      {/* Thumbnail */}
      <div className="shrink-0 w-20 h-20 rounded-lg overflow-hidden bg-panel">
        <ItemImage
          image={item.image}
          category={item.category}
          className="w-20 h-20"
          iconSize={26}
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <h2 className="font-display text-lg font-medium text-ink truncate">
          {item.title}
        </h2>

        <div className="flex flex-wrap gap-x-6 gap-y-1 mt-2 text-sm text-ink/70">
          <p>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink/40 mr-1.5">
              Student
            </span>
            {item.claimDetails?.studentName || "Unknown"}
          </p>

          <p>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink/40 mr-1.5">
              Found
            </span>
            {item.foundArea}
          </p>

          <p>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink/40 mr-1.5">
              Date
            </span>
            {new Date(item.foundDate).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="shrink-0 flex flex-col items-end gap-3">
        <StatusBadge status={item.status} />

        <div className="flex gap-2">
          <Link
            to={`/staff/claims/${item._id}`}
            className="inline-flex items-center gap-1.5
            border border-brass text-brass
            hover:bg-brass hover:text-white
            rounded-md px-4 py-1.5
            font-mono text-[11px] uppercase tracking-wide
            transition-colors"
          >
            View Claim
          </Link>

          {item.status === "CLAIM_APPROVED" && (
            <Link
              to={`/staff/claims/${item._id}/delivery`}
              className="inline-flex items-center gap-1.5
              bg-moss hover:bg-[#3f584a]
              text-white
              rounded-md
              px-4 py-1.5
              font-mono text-[11px] uppercase tracking-wide
              transition-colors"
            >
              Deliver
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default Claims;
