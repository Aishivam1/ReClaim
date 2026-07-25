import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  getFoundItemById,
  approveClaim,
  rejectClaim,
} from "../../api/foundItemApi";
import StatusBadge from "../../components/common/StatusBadge";
import ItemImage from "../../components/common/ItemImage";

/**
 * THEME — "Claim Ticket" (Staff View)
 * ------------------------------------------------------------------
 * Wider layout with reduced height — image column is shorter,
 * details are compact, card spans nearly full width.
 * ------------------------------------------------------------------
 */

function ClaimDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [confirmingAction, setConfirmingAction] = useState(null);

  useEffect(() => {
    loadClaim();
  }, []);

  const loadClaim = async () => {
    setLoading(true);
    const response = await getFoundItemById(id);
    if (response.success) {
      setItem(response.data);
    } else {
      setError(response.message || "Failed to load claim details");
    }
    setLoading(false);
  };

  const handleApprove = async () => {
    setActionLoading(true);
    setError("");
    const response = await approveClaim(id);
    setActionLoading(false);
    if (response.success) {
      navigate("/staff/claims");
    } else {
      setError(response.message || "Failed to approve claim");
    }
  };

  const handleReject = async () => {
    setActionLoading(true);
    setError("");
    const response = await rejectClaim(id);
    setActionLoading(false);
    if (response.success) {
      navigate("/staff/claims");
    } else {
      setError(response.message || "Failed to reject claim");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-full border-2 border-brass/30 border-t-brass animate-spin" />
          <p className="font-mono text-sm tracking-wide text-ink/50">
            Retrieving claim ticket…
          </p>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="bg-white rounded-lg border border-ink/[0.06] shadow-[0_20px_50px_-15px_rgba(27,36,48,0.25)] p-8 text-center max-w-md">
          <p className="font-display text-lg text-ink/60">Claim not found</p>
          <Link
            to="/staff/claims"
            className="mt-4 inline-block font-mono text-xs uppercase tracking-[0.15em] text-brass hover:text-brass-dark transition-colors"
          >
            ← Back to Claims
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-parchment py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Link
          to="/staff/claims"
          className="group mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-ink/60 hover:text-brass transition-colors"
        >
          <span className="transition-transform group-hover:-translate-x-1">
            ←
          </span>
          Back to Claims
        </Link>

        <div className="relative bg-white rounded-lg shadow-[0_20px_50px_-15px_rgba(27,36,48,0.25)] border border-ink/[0.06]">
          {/* Status Stamp — pinned to the card corner, half on the card, half on the page background */}
          <StatusStamp status={item.status} />

          <div className="grid md:grid-cols-2">
            {/* Left — Image / Stub */}
            <div className="relative p-6 bg-panel flex flex-col items-center justify-center md:rounded-l-lg overflow-hidden min-h-[240px] md:min-h-[280px]">
              <div className="absolute top-4 left-4 -rotate-3 border border-ink/20 rounded px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-ink/50">
                Ref · {String(id).slice(-6)}
              </div>
              <div className="mt-6 w-full max-w-[200px] flex justify-center">
                <ItemImage image={item.image} category={item.category} />
              </div>
            </div>

            {/* Perforated seam */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 border-l-2 border-dashed border-ink/15"
            />
            <div
              aria-hidden="true"
              className="hidden md:block absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-parchment border border-ink/10"
            />
            <div
              aria-hidden="true"
              className="hidden md:block absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-parchment border border-ink/10"
            />
            <div
              aria-hidden="true"
              className="md:hidden border-t-2 border-dashed border-ink/15 mx-4"
            />

            {/* Right — Details */}
            <div className="p-6 md:p-8">
              {/* Error Banner */}
              {error && (
                <div className="mb-3 bg-rust/10 border border-rust/20 rounded-md p-2 text-rust font-body text-sm">
                  {error}
                </div>
              )}

              <div className="flex justify-between items-start gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass mb-1">
                    Claim Verification · {item.category}
                  </p>
                  <h1 className="font-display text-2xl md:text-3xl font-medium text-ink leading-tight">
                    {item.title}
                  </h1>
                </div>
              </div>

              <div className="my-4 border-t border-dashed border-ink/15" />

              {/* Found Item */}
              <h2 className="font-display text-base font-medium text-ink mb-2">
                Found Item
              </h2>
              <div className="grid grid-cols-2 gap-y-3 gap-x-6">
                {[
                  ["Brand", item.brand || "—"],
                  ["Color", item.color],
                  ["Found Area", item.foundArea],
                  ["Rack Number", item.rackNumber || "—"],
                  ["Found Date", new Date(item.foundDate).toLocaleDateString()],
                  ["Received By", item.receivedBy],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-ink/45 mb-0.5">
                      {label}
                    </p>
                    <p className="font-semibold text-sm text-ink">{value}</p>
                  </div>
                ))}
              </div>

              <div className="my-4 border-t border-dashed border-ink/15" />

              {/* Claim Information */}
              <h2 className="font-display text-base font-medium text-ink mb-2">
                Claim Information
              </h2>
              <div className="grid grid-cols-2 gap-y-3 gap-x-6">
                {[
                  ["Student Name", item.claimDetails?.studentName || "—"],
                  ["University ID", item.claimDetails?.userId || "—"],
                  ["Phone", item.claimDetails?.phone || "—"],
                  ["Email", item.claimDetails?.email || "—"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-ink/45 mb-0.5">
                      {label}
                    </p>
                    <p className="font-semibold text-sm text-ink">{value}</p>
                  </div>
                ))}
              </div>

              <div className="my-4 border-t border-dashed border-ink/15" />

              {/* Two-column layout for Ownership and Delivery */}
              <div
                className={
                  item.status === "DELIVERED"
                    ? "grid grid-cols-1 md:grid-cols-2 gap-6"
                    : ""
                }
              >
                {/* Left: Ownership Verification */}
                <div>
                  <h2 className="font-display text-base font-medium text-ink mb-2">
                    Ownership Verification
                  </h2>
                  <div className="bg-panel rounded-md p-3 mb-2 flex items-start gap-3">
                    <div className="flex-1">
                      <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-ink/45 mb-0.5">
                        Hidden Identification
                      </p>
                      <p className="font-body text-sm text-ink">
                        {item.claimDetails?.hiddenIdentification || "—"}
                      </p>
                    </div>
                  </div>
                  <div className="bg-panel rounded-md p-3 flex items-start gap-3">
                    <div className="flex-1">
                      <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-ink/45 mb-0.5">
                        Additional Notes
                      </p>
                      <p className="font-body text-sm text-ink">
                        {item.claimDetails?.additionalNotes || "—"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Delivery Information (only when delivered) */}
                {item.status === "DELIVERED" && (
                  <div>
                    <h2 className="font-display text-base font-medium text-ink mb-2">
                      Delivery Information
                    </h2>
                    <div className="grid grid-cols-2 gap-y-3 gap-x-6">
                      <div>
                        <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-ink/45 mb-0.5">
                          Delivered By
                        </p>
                        <p className="font-semibold text-sm text-ink">
                          {item.deliveredBy || "—"}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-ink/45 mb-0.5">
                          Delivered Date
                        </p>
                        <p className="font-semibold text-sm text-ink">
                          {item.deliveredDate
                            ? new Date(item.deliveredDate).toLocaleDateString()
                            : "—"}
                        </p>
                      </div>
                    </div>
                    {item.deliveryRemark && (
                      <div className="bg-panel rounded-md p-3 mt-2 flex items-start gap-3">
                        <div className="flex-1">
                          <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-ink/45 mb-0.5">
                            Delivery Remark
                          </p>
                          <p className="font-body text-sm text-ink">
                            {item.deliveryRemark}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="my-4 border-t border-dashed border-ink/15" />

              {/* Staff Actions */}
              <div>
                <h2 className="font-display text-base font-medium text-ink mb-2">
                  Staff Actions
                </h2>

                {item.status === "VERIFICATION_PENDING" ? (
                  <>
                    {confirmingAction === null ? (
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => setConfirmingAction("approve")}
                          className="bg-brass hover:bg-brass-dark text-white py-2 px-5 rounded-md font-display font-medium text-sm transition"
                        >
                          Approve Claim
                        </button>
                        <button
                          onClick={() => setConfirmingAction("reject")}
                          className="bg-rust hover:bg-rust/80 text-white py-2 px-5 rounded-md font-display font-medium text-sm transition"
                        >
                          Reject Claim
                        </button>
                      </div>
                    ) : (
                      <div className="bg-rust/[0.06] border border-rust/20 rounded-md px-3 py-2">
                        <p className="font-body text-sm text-ink/80 mb-1.5">
                          {confirmingAction === "approve"
                            ? `Approve claim for "${item.title}"?`
                            : `Reject claim for "${item.title}"? This will make the item available again.`}
                        </p>
                        <div className="flex flex-wrap gap-3">
                          <button
                            onClick={() => setConfirmingAction(null)}
                            disabled={actionLoading}
                            className="font-mono text-[10px] uppercase tracking-wide text-ink/50 hover:text-ink transition-colors disabled:opacity-50"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={
                              confirmingAction === "approve"
                                ? handleApprove
                                : handleReject
                            }
                            disabled={actionLoading}
                            className={`font-mono text-[10px] uppercase tracking-wide text-white rounded px-2.5 py-1 transition-opacity disabled:opacity-50 ${
                              confirmingAction === "approve"
                                ? "bg-brass hover:bg-brass-dark"
                                : "bg-rust hover:bg-rust/80"
                            }`}
                          >
                            {actionLoading
                              ? confirmingAction === "approve"
                                ? "Approving…"
                                : "Rejecting…"
                              : confirmingAction === "approve"
                                ? "Yes, approve"
                                : "Yes, reject"}
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="bg-panel rounded-md p-3 text-center">
                    <p className="font-body text-sm text-ink/60">
                      {item.status === "CLAIM_APPROVED" && (
                        <>
                          <span className="text-moss font-medium">✓</span> This
                          claim has been approved.
                        </>
                      )}
                      {item.status === "DELIVERED" && (
                        <>
                          <span className="text-moss font-medium">✓</span> This
                          item has been delivered.
                        </>
                      )}
                      {item.status === "FOUND" && (
                        <>
                          <span className="text-ink/40">⏺</span> No active claim
                          on this item.
                        </>
                      )}
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-4 text-center font-mono text-[9px] uppercase tracking-[0.15em] text-ink/30">
                Claim Ticket · {new Date(item.updatedAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClaimDetails;

// Same ink-stamp effect as FoundItemDetails.jsx — pinned to the card's
// corner so roughly half overlaps the white card and half bleeds onto
// the parchment page background. Purely decorative; StatusBadge inside
// still carries the real accessible status text.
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