import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getFoundItems } from "../../api/foundItemApi";
import FoundItemCard from "../../components/foundItems/FoundItemCard";
import CategorySelect from "../../components/common/CategorySelect";

// Same "Claim Ticket" theme as FoundItemDetails.jsx
// ink #1B2430 · parchment #F6F1E7 · panel #EFE9DA · brass #B8863B / #96692A
// display: Fraunces · body: Inter · mono: IBM Plex Mono
// Move the two Google Fonts <link> tags into index.html once — see FoundItemDetails.jsx.

function FoundItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const links = [
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&display=swap",
      "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap",
    ];
    links.forEach((href) => {
      if (!document.querySelector(`link[href="${href}"]`)) {
        const el = document.createElement("link");
        el.rel = "stylesheet";
        el.href = href;
        document.head.appendChild(el);
      }
    });
  }, []);

  useEffect(() => {
    loadItems();
  }, [search, category, status, sort, page]);

  const loadItems = async () => {
    const response = await getFoundItems({
      search,
      category,
      status,
      sort,
      page,
    });
    setItems(response.data);
    setTotalPages(response.totalPages);
  };

  const selectClass =
    "w-full border border-[#1B2430]/15 rounded-md px-3 py-2 bg-white text-sm text-[#1B2430] " +
    "focus:outline-none focus:ring-2 focus:ring-[#B8863B]/40 focus:border-[#B8863B] transition-colors";

  const labelClass =
    "block font-['IBM_Plex_Mono'] text-[10px] uppercase tracking-[0.15em] text-[#1B2430]/45 mb-1.5";

  return (
    <div className="min-h-screen bg-[#F6F1E7] font-['Inter']">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-8">
          <div>
            <p className="font-['IBM_Plex_Mono'] text-[11px] uppercase tracking-[0.2em] text-[#B8863B] mb-2">
              Lost &amp; Found Registry
            </p>
            <h1 className="font-['Fraunces'] text-3xl font-semibold text-[#1B2430]">
              {user?.role === "STAFF" ? "Manage Found Items" : "Found Items"}
            </h1>
            <p className="text-[#1B2430]/60 mt-1 text-sm">
              {items.length} item{items.length === 1 ? "" : "s"} on record this
              page
            </p>
          </div>

          {(user?.role === "STAFF" || user?.role === "ADMIN") && (
            <Link
              to="/found-items/create"
              className="inline-flex items-center gap-2 bg-[#B8863B] hover:bg-[#96692A] text-white
    px-5 py-2.5 rounded-md font-['Fraunces'] font-medium tracking-wide
    shadow-[0_10px_25px_-8px_rgba(184,134,59,0.5)] transition-all hover:-translate-y-0.5
    focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8863B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F1E7]"
            >
              <span className="text-lg leading-none">+</span>
              Log Found Item
            </Link>
          )}
        </div>

        {/* Toolbar */}
        <div className="bg-white rounded-lg shadow-[0_10px_30px_-15px_rgba(27,36,48,0.2)] border border-[#1B2430]/[0.06] p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            <div className="md:col-span-1">
              <label className={labelClass}>Search</label>
              <input
                type="text"
                placeholder="Title, brand, area…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={selectClass}
              />
            </div>

            <div>
              <label className={labelClass}>Category</label>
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
                <option value="FOUND">Found</option>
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

        {/* Items Grid */}
        {items.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-[#1B2430]/15 rounded-lg bg-white/40">
            <p className="font-['Fraunces'] text-xl text-[#1B2430]/70 mb-1">
              No items match this search
            </p>
            <p className="text-sm text-[#1B2430]/45">
              Try clearing a filter or checking back later.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item) => (
              <FoundItemCard
                key={item._id}
                item={item}
                onDeleted={(deletedId) =>
                  setItems((prev) => prev.filter((i) => i._id !== deletedId))
                }
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="flex justify-center items-center gap-3 mt-8">
          <button
            onClick={() => setPage((p) => p - 1)}
            disabled={page === 1}
            className={`px-4 py-2 rounded border ${
              page === 1
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-white hover:bg-brass hover:text-white border-brass text-brass"
            }`}
          >
            Previous
          </button>

          <span className="font-mono">
            Page {page} of {totalPages}
          </span>

          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={page >= totalPages || totalPages === 0}
            className={`px-4 py-2 rounded border ${
              page >= totalPages || totalPages === 0
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-white hover:bg-brass hover:text-white border-brass text-brass"
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoundItems;
