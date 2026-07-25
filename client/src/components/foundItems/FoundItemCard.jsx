import { useState } from "react";
import { Link } from "react-router-dom";
import StatusBadge from "../common/StatusBadge";
import ItemImage from "../common/ItemImage";
import { deleteFoundItem } from "../../api/foundItemApi";
import { Eye, Pencil, Trash2 } from "lucide-react";

// Same "Claim Ticket" theme — see THEME.md
// Action bar mirrors the segmented View/Edit/Cancel pattern from MyClaims.jsx
// so row-level actions look the same everywhere in the app.

function FoundItemCard({ item, onDeleted }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isStaff = user?.role === "STAFF" || user?.role === "ADMIN";

  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    setDeleting(true);
    setError("");

    const response = await deleteFoundItem(item._id);
    setDeleting(false);

    if (response.success) {
      if (onDeleted) {
        onDeleted(item._id);
      } else {
        // Fallback if this card is used somewhere without the onDeleted prop wired up yet.
        window.location.reload();
      }
    } else {
      setConfirming(false);
      setError(response.message || "Failed to delete item.");
    }
  };

  return (
    <div
      className="group bg-white rounded-lg border border-ink/[0.06] overflow-hidden
      shadow-[0_8px_20px_-12px_rgba(27,36,48,0.25)]
      hover:shadow-[0_16px_35px_-15px_rgba(184,134,59,0.35)] hover:-translate-y-1
      transition-all duration-300"
    >
      {/* Item Image */}
      <div className="relative bg-panel">
        <ItemImage image={item.image} category={item.category} />
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm font-mono text-[9px] uppercase tracking-[0.15em] text-ink/60 px-2 py-1 rounded">
          {item.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h2 className="font-display text-lg font-medium text-ink leading-snug truncate">
          {item.title}
        </h2>

        <div className="mt-4 space-y-1.5 text-sm">
          <p className="text-ink/70">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink/40 mr-1.5">
              Color
            </span>
            {item.color}
          </p>
          <p className="text-ink/70">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink/40 mr-1.5">
              Area
            </span>
            {item.foundArea}
          </p>
          <p className="text-ink/70">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink/40 mr-1.5">
              Rack
            </span>
            {item.rackNumber || "—"}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-dashed border-ink/15">
          {error && <p className="mb-3 text-xs text-rust font-body">{error}</p>}

          {confirming ? (
            <div className="flex flex-wrap items-center gap-3 bg-rust/[0.06] border border-rust/20 rounded-md px-3 py-2">
              <p className="font-body text-xs text-ink/80 mr-auto">
                <p className="font-body text-xs text-ink/80 mr-auto">
                  Delete <strong>{item.title}</strong>?
                </p>{" "}
              </p>
              <button
                onClick={() => setConfirming(false)}
                disabled={deleting}
                className="font-mono text-[11px] uppercase tracking-wide text-ink/50 hover:text-ink transition-colors"
              >
                No
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="font-mono text-[11px] uppercase tracking-wide text-white bg-rust hover:opacity-90
                rounded px-2.5 py-1 transition-opacity disabled:opacity-50"
              >
                {deleting ? "Deleting…" : "Yes, delete"}
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              <StatusBadge status={item.status} />

              <div className="inline-flex items-center self-end rounded-md border border-ink/10 divide-x divide-ink/10 overflow-hidden">
                <Link
                  to={`/found-items/${item._id}`}
                  className="flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide
                  text-ink/60 hover:bg-ink/[0.04] hover:text-brass transition-colors
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:z-10"
                >
                  <Eye size={12} strokeWidth={2} />
                  View
                </Link>

                {isStaff && item.status !== "DELIVERED" && (
                  <>
                    <Link
                      to={`/found-items/${item._id}/edit`}
                      className="flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide
      text-ink/60 hover:bg-ink/[0.04] hover:text-brass transition-colors
      focus:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:z-10"
                    >
                      <Pencil size={12} strokeWidth={2} />
                      Edit
                    </Link>

                    <button
                      onClick={() => setConfirming(true)}
                      className="flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide
      text-ink/60 hover:bg-rust/[0.08] hover:text-rust transition-colors
      focus:outline-none focus-visible:ring-2 focus-visible:ring-rust focus-visible:z-10"
                    >
                      <Trash2 size={12} strokeWidth={2} />
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FoundItemCard;
