import { useEffect, useState } from "react";

import { getFoundItems } from "../api/foundItemApi";

import FoundItemCard from "../components/FoundItemCard";

function FoundItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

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

  return (
    <div className="p-6">
      {/* Header */}

      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Found Items</h1>

          <p className="text-gray-500 mt-1">Manage and track found items</p>
        </div>

        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
          + Add Found Item
        </button>
      </div>

      {/* Toolbar */}

      <div className="bg-white rounded-xl shadow-md p-5 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}

          <input
            type="text"
            placeholder="Search items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {/* Category */}

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border rounded-lg px-4 py-2"
          >
            <option value="">All Categories</option>

            <option value="Bag">Bag</option>

            <option value="Phone">Phone</option>

            <option value="Wallet">Wallet</option>

            <option value="Laptop">Laptop</option>

            <option value="ID Card">ID Card</option>
          </select>

          {/* Status */}

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border rounded-lg px-4 py-2"
          >
            <option value="">All Status</option>

            <option value="FOUND">FOUND</option>

            <option value="VERIFICATION_PENDING">VERIFICATION PENDING</option>

            <option value="CLAIMED">CLAIMED</option>

            <option value="RETURNED">RETURNED</option>
          </select>
          {/* Sort */}

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border rounded-lg px-4 py-2"
          >
            <option value="">Sort by</option>

            <option value="newest">Newest First</option>

            <option>Oldest First</option>
          </select>
        </div>
      </div>

      {/* Items Grid */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item) => (
          <FoundItemCard key={item._id} item={item} />
        ))}
      </div>
      <div className="flex justify-center items-center gap-5 mt-8">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-5 py-2 bg-gray-200 rounded-lg disabled:opacity-50"
        >
          ← Previous
        </button>

        <span className="font-semibold">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-5 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export default FoundItems;
