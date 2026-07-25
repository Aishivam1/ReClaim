import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import ItemImage from "../../components/common/ItemImage";
import { getFoundItemById } from "../../api/foundItemApi";
import StatusBadge from "../../components/common/StatusBadge";

/**
 * THEME — "Claim Ticket"
 * ------------------------------------------------------------------
 * A lost & found item reads like a claim ticket at a property desk:
 * a stamped reference, a perforated stub, and a signature to collect it.
 * See THEME.md for the full token/pattern reference.
 * ------------------------------------------------------------------
 */

function FoundItemDetails() {
  const { id } = useParams();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [item, setItem] = useState(null);

  useEffect(() => {
    loadItem();
  }, [id]);

  const loadItem = async () => {
    const response = await getFoundItemById(id);
    setItem(response.data);
  };

  if (!item) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 font-body">
          <div className="h-10 w-10 rounded-full border-2 border-brass/30 border-t-brass animate-spin" />
          <p className="text-sm tracking-wide text-ink/50 font-mono">
            Retrieving ticket…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-parchment py-8 font-body">
      <div className="max-w-5xl mx-auto px-6">
        {/* Back Button */}
        <Link
          to="/found-items"
          className="group mb-5 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-ink/60 hover:text-brass transition-colors"
        >
          <span className="transition-transform group-hover:-translate-x-1">←</span>
          Back to Found Items
        </Link>

        {/* Card */}
        <div className="relative bg-white rounded-lg shadow-[0_20px_50px_-15px_rgba(27,36,48,0.25)] border border-ink/[0.06]">
          {/* Status Stamp — pinned to the card corner, half on the card, half on the page background */}
          <StatusStamp status={item.status} />

          <div className="grid md:grid-cols-2">
            {/* Left — Image / Stub */}
            <div className="relative p-6 bg-panel flex flex-col items-center justify-center md:rounded-l-lg overflow-hidden">
              <div className="absolute top-5 left-5 -rotate-3 border border-ink/20 rounded px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">
                Ref · {item._id ? String(item._id).slice(-6) : "N/A"}
              </div>

              <div className="mt-4 w-full flex justify-center">
                <ItemImage image={item.image} category={item.category} className="w-full h-40 rounded-md" />
              </div>
            </div>

            {/* Perforated seam */}
            <div aria-hidden="true" className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 border-l-2 border-dashed border-ink/15" />
            <div aria-hidden="true" className="hidden md:block absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-parchment border border-ink/10" />
            <div aria-hidden="true" className="hidden md:block absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-parchment border border-ink/10" />
            <div aria-hidden="true" className="md:hidden border-t-2 border-dashed border-ink/15 mx-8" />

            {/* Right — Details */}
            <div className="p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass mb-1.5">
                Found Item · {item.category}
              </p>
              <h1 className="font-display text-3xl font-medium text-ink leading-tight">
                {item.title}
              </h1>

              <div className="mt-3">
                {user?.role === "STUDENT" ? (
                  item.status === "FOUND" ? (
                    <StatusBadge status={item.status} />
                  ) : item.status === "VERIFICATION_PENDING" ? (
                    <div className="w-full rounded-lg border border-brass/25 bg-brass/[0.06] p-4">
                      <StatusBadge status={item.status} />
                      <h3 className="mt-3 text-base font-display font-medium text-ink">
                        Claim Under Review
                      </h3>
                      <p className="mt-1.5 text-sm text-ink/65 leading-6">
                        Your claim has been submitted successfully. Our staff is
                        reviewing your ownership details. You will be notified
                        once your claim is approved or rejected.
                      </p>
                    </div>
                  ) : item.status === "CLAIM_APPROVED" ? (
                    <div className="w-full rounded-lg border border-moss/25 bg-moss/[0.06] p-4">
                      <StatusBadge status={item.status} />
                      <h3 className="mt-3 text-base font-display font-medium text-moss">
                        🎉 Claim Approved
                      </h3>
                      <p className="mt-1.5 text-sm text-ink/65 leading-6">
                        Your claim has been approved by the Lost &amp; Found staff.
                      </p>
                      <div className="mt-3 rounded-md border border-moss/20 bg-white p-3">
                        <p className="mb-1.5 font-display font-medium text-ink text-sm">
                          Please visit the Lost &amp; Found Office with:
                        </p>
                        <ul className="list-inside list-disc space-y-0.5 text-sm text-ink/70">
                          <li>Your College ID Card</li>
                          <li>Any ownership proof (if available)</li>
                          <li>Be ready to identify the item</li>
                        </ul>
                        <p className="mt-3 text-sm font-medium text-ink">
                          After successful physical verification, the staff
                          will hand over your item.
                        </p>
                      </div>
                    </div>
                  ) : item.status === "DELIVERED" ? (
                    <div className="w-full rounded-lg border border-ink/15 bg-ink/[0.04] p-4">
                      <StatusBadge status={item.status} />
                      <h3 className="mt-3 text-base font-display font-medium text-ink">
                        Item Delivered
                      </h3>
                      <p className="mt-1.5 text-sm text-ink/65 leading-6">
                        This item has already been collected successfully.
                      </p>
                    </div>
                  ) : (
                    <StatusBadge status={item.status} />
                  )
                ) : (
                  <StatusBadge status={item.status} />
                )}
              </div>

              <div className="my-5 border-t border-dashed border-ink/15" />

              <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                {[
                  ["Brand", item.brand || "—"],
                  ["Color", item.color],
                  ["Found Area", item.foundArea],
                  ["Rack Number", item.rackNumber || "—"],
                  ["Found Date", new Date(item.foundDate).toLocaleDateString()],
                  ["Received By", item.receivedBy],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 mb-0.5">
                      {label}
                    </p>
                    <p className="font-semibold text-ink text-sm">{value}</p>
                  </div>
                ))}
              </div>

              <div className="my-5 border-t border-dashed border-ink/15" />

              <h2 className="font-display text-lg font-medium text-ink mb-2">Description</h2>
              <p className="text-ink/70 text-sm leading-6">{item.description}</p>

              {/* Role/status-driven action area */}
              {user?.role === "STUDENT" ? (
                item.status === "FOUND" ? (
                  <Link
                    to={`/found-items/${item._id}/claim`}
                    className="block mt-6 w-full bg-brass hover:bg-brass-dark text-white py-3 rounded-md text-center"
                  >
                    Claim Item
                  </Link>
                ) : (
null                )
              ) : (
                <Link
                  to={`/found-items/${item._id}/edit`}
                  className="block mt-6 w-full border border-brass text-brass hover:bg-brass hover:text-white py-3 rounded-md text-center"
                >
                  Manage Item
                </Link>
              )}

              <p className="mt-2.5 text-center text-xs text-ink/40 font-body">
                Bring a valid ID and this reference number to the front desk.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FoundItemDetails;

// A status "stamp" pinned to the card's corner — deliberately positioned
// so roughly half of it overlaps the white card and half bleeds onto the
// parchment page background, like a real stamp pressed onto a ticket.
// Purely visual/decorative — the badges/panels elsewhere still carry the
// actual accessible status text.
function StatusStamp({ status }) {
  const STAMP_CONFIG = {
    FOUND: { label: "Found", classes: "border-ink text-ink" },
    VERIFICATION_PENDING: { label: "Pending", classes: "border-brass text-brass" },
    CLAIM_APPROVED: { label: "Approved", classes: "border-moss text-moss" },
    DELIVERED: { label: "Delivered", classes: "border-ink text-ink" },
  };

  const config = STAMP_CONFIG[status] || { label: status || "Unknown", classes: "border-rust text-rust" };

  return (
    <div
      aria-hidden="true"
      className={`absolute -top-4 -right-3 md:-top-5 md:-right-5 z-10 select-none pointer-events-none
      -rotate-[10deg] bg-parchment/95 rounded-md px-4 py-1.5
      font-display font-bold uppercase tracking-[0.15em] text-sm
      border-[3px] border-double ${config.classes}
      shadow-[0_6px_16px_-6px_rgba(27,36,48,0.35)]`}
    >
      {config.label}
    </div>
  );
}