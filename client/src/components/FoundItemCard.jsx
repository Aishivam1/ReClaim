import StatusBadge from "./StatusBadge";

function FoundItemCard({ item }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">

      {/* Image */}

      <img
        src={
          item.image ||
          "https://placehold.co/600x400?text=No+Image"
        }
        alt={item.title}
        className="w-full h-48 object-cover"
      />

      {/* Content */}

      <div className="p-5">

        <h2 className="text-xl font-bold text-gray-800">
          {item.title}
        </h2>

        <p className="text-gray-500 mt-1">
          {item.category}
        </p>

        <div className="mt-4 space-y-2">

          <p>
            <strong>Color:</strong> {item.color}
          </p>

          <p>
            <strong>Found Area:</strong> {item.foundArea}
          </p>

          <p>
            <strong>Rack:</strong> {item.rackNumber || "-"}
          </p>

        </div>

        <div className="mt-5 flex justify-between items-center">

          <StatusBadge status={item.status} />

          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">

            View Details

          </button>

        </div>

      </div>

    </div>
  );
}

export default FoundItemCard;