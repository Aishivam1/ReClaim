import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getFoundItemById, updateFoundItem } from "../../api/foundItemApi";
import ItemImage from "../../components/common/ItemImage";
import StatusBadge from "../../components/common/StatusBadge";

/**
 * THEME — "Delivery Verification" (Staff)
 * ------------------------------------------------------------------
 * Dedicated page for staff to confirm item delivery.
 * Matches the claim ticket aesthetic with parchment background,
 * perforated seams, and themed form elements.
 * ------------------------------------------------------------------
 */

function DeliveryItem() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [deliveryDate, setDeliveryDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [deliveryRemark, setDeliveryRemark] = useState("");
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    loadItem();
  }, []);

  const loadItem = async () => {
    setLoading(true);
    const response = await getFoundItemById(id);

    if (response.success) {
      setItem(response.data);
    } else {
      setError(response.message || "Failed to load item");
    }

    setLoading(false);
  };

  const handleConfirmDelivery = async () => {
    // Validate
    if (!deliveryDate) {
      setError("Please select the delivery date.");
      return;
    }

    if (!deliveryRemark.trim()) {
      setError("Please enter a delivery remark.");
      return;
    }

    setSubmitting(true);
    setError("");

    const response = await updateFoundItem(item._id, {
      status: "DELIVERED",
      deliveredBy: user?.name || user?.email || "Staff",
      deliveredDate: deliveryDate,
      deliveryRemark: deliveryRemark.trim(),
    });

    setSubmitting(false);

    if (response.success) {
      // Success — redirect to claims page
      navigate("/staff/claims");
    } else {
      setError(response.message || "Failed to deliver item.");
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-full border-2 border-brass/30 border-t-brass animate-spin" />
          <p className="font-mono text-sm tracking-wide text-ink/50">
            Loading delivery details…
          </p>
        </div>
      </div>
    );
  }

  // Item not found
  if (!item) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="bg-white rounded-lg border border-ink/[0.06] shadow-[0_20px_50px_-15px_rgba(27,36,48,0.25)] p-8 text-center max-w-md">
          <p className="font-display text-lg text-ink/60">Item not found</p>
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

  // Check if item is in correct state for delivery
  if (item.status !== "CLAIM_APPROVED") {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="bg-white rounded-lg border border-ink/[0.06] shadow-[0_20px_50px_-15px_rgba(27,36,48,0.25)] p-8 text-center max-w-md">
          <p className="font-display text-lg text-ink/60 mb-2">
            Cannot deliver this item
          </p>
          <p className="text-sm text-ink/50">
            Only approved claims can be delivered. Current status:{" "}
            <StatusBadge status={item.status} />
          </p>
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
    <div className="min-h-screen bg-parchment py-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Back Button */}
        <Link
          to="/staff/claims"
          className="group mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-ink/60 hover:text-brass transition-colors"
        >
          <span className="transition-transform group-hover:-translate-x-1">←</span>
          Back to Claims
        </Link>

        {/* Card */}
        <div className="relative bg-white rounded-lg shadow-[0_20px_50px_-15px_rgba(27,36,48,0.25)] border border-ink/[0.06]">
          <div className="grid md:grid-cols-2">
            {/* Left — Image */}
            <div className="relative p-8 bg-panel flex flex-col items-center justify-center md:rounded-l-lg overflow-hidden min-h-[280px]">
              {/* stamp label */}
              <div className="absolute top-6 left-6 -rotate-3 border border-ink/20 rounded px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">
                Delivery · {String(id).slice(-6)}
              </div>

              <div className="mt-8 w-full max-w-[240px] flex justify-center">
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
              className="md:hidden border-t-2 border-dashed border-ink/15 mx-8"
            />

            {/* Right — Details */}
            <div className="p-8">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass mb-2">
                    Delivery Verification · {item.category}
                  </p>
                  <h1 className="font-display text-3xl font-medium text-ink leading-tight">
                    {item.title}
                  </h1>
                </div>
                <StatusBadge status={item.status} />
              </div>

              <div className="my-6 border-t border-dashed border-ink/15" />

              {/* Item & Student Info */}
              <div className="grid grid-cols-2 gap-y-4 gap-x-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 mb-0.5">
                    Student Name
                  </p>
                  <p className="font-semibold text-ink">
                    {item.claimDetails?.studentName || "—"}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 mb-0.5">
                    University ID
                  </p>
                  <p className="font-semibold text-ink">
                    {item.claimDetails?.userId || "—"}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 mb-0.5">
                    Found Area
                  </p>
                  <p className="font-semibold text-ink">{item.foundArea}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 mb-0.5">
                    Rack Number
                  </p>
                  <p className="font-semibold text-ink">{item.rackNumber || "—"}</p>
                </div>
              </div>

              <div className="my-6 border-t border-dashed border-ink/15" />

              {/* Delivery Verification Form */}
              <div>
                <h2 className="font-display text-xl font-medium text-ink mb-4">
                  Delivery Verification
                </h2>

                {/* Error Banner */}
                {error && (
                  <div className="mb-4 bg-rust/10 border border-rust/20 rounded-md p-3 text-rust font-body text-sm">
                    {error}
                  </div>
                )}

                <div className="space-y-4">
                  {/* Delivered By (read-only) */}
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 mb-1">
                      Delivered By
                    </label>
                    <input
                      type="text"
                      value={user?.name || "Staff"}
                      readOnly
                      className="w-full rounded-md border border-ink/15 bg-panel px-4 py-2.5 text-sm text-ink"
                    />
                  </div>

                  {/* Delivery Date */}
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 mb-1">
                      Delivery Date *
                    </label>
                    <input
                      type="date"
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="w-full rounded-md border border-ink/15 px-4 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brass/40 focus:border-brass transition-colors"
                    />
                  </div>

                  {/* Delivery Remark */}
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 mb-1">
                      Delivery Remark *
                    </label>
                    <textarea
                      rows="3"
                      value={deliveryRemark}
                      onChange={(e) => setDeliveryRemark(e.target.value)}
                      placeholder="Student ID verified. Hidden details matched."
                      className="w-full rounded-md border border-ink/15 px-4 py-2.5 text-sm text-ink resize-none focus:outline-none focus:ring-2 focus:ring-brass/40 focus:border-brass transition-colors"
                    />
                  </div>
                </div>

                {/* Confirm Button */}
                <div className="flex justify-end mt-6">
                  {!confirming ? (
                    <button
                      onClick={() => setConfirming(true)}
                      className="bg-moss hover:bg-[#3f584a] text-white px-6 py-2.5 rounded-md font-display font-medium transition hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-moss focus-visible:outline-none"
                    >
                      Confirm Delivery
                    </button>
                  ) : (
                    <div className="bg-moss/[0.06] border border-moss/20 rounded-md px-4 py-3">
                      <p className="font-body text-sm text-ink/80 mb-2">
                        Deliver <strong>{item.title}</strong> to{" "}
                        {item.claimDetails?.studentName}?
                      </p>
                      <div className="flex gap-3">
                        <button
                          onClick={() => setConfirming(false)}
                          disabled={submitting}
                          className="font-mono text-[11px] uppercase tracking-wide text-ink/50 hover:text-ink transition-colors disabled:opacity-50"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleConfirmDelivery}
                          disabled={submitting}
                          className="bg-moss hover:bg-[#3f584a] text-white px-3 py-1 rounded font-mono text-[11px] uppercase tracking-wide transition disabled:opacity-50"
                        >
                          {submitting ? "Delivering…" : "Yes, Deliver"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Footer */}
              <p className="mt-6 text-center font-mono text-[9px] uppercase tracking-[0.15em] text-ink/30">
                Delivery Ticket · {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeliveryItem;