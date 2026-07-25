import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Eye, Pencil, X } from "lucide-react";
import { getMyClaims, deleteClaim } from "../../api/foundItemApi";
import StatusBadge from "../../components/common/StatusBadge";

function MyClaims() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmId, setConfirmId] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);
  const [feedback, setFeedback] = useState(null); // { type: "success" | "error", text }

  useEffect(() => {
    loadClaims();
  }, []);

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), 4000);
    return () => clearTimeout(timer);
  }, [feedback]);

  const loadClaims = async () => {
    setLoading(true);
    const response = await getMyClaims();

    if (response.success) {
      setClaims(response.data);
    }
    setLoading(false);
  };

  const handleCancel = async (id) => {
    setCancellingId(id);
    const response = await deleteClaim(id);
    setCancellingId(null);
    setConfirmId(null);

    if (response.success) {
      setFeedback({ type: "success", text: "Claim cancelled successfully." });
      loadClaims();
    } else {
      setFeedback({ type: "error", text: response.message || "Could not cancel claim." });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 font-body">
          <div className="h-10 w-10 rounded-full border-2 border-brass/30 border-t-brass animate-spin" />
          <p className="text-sm tracking-wide text-ink/50 font-mono">
            Loading your claims…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-parchment py-12 font-body">
      <div className="max-w-5xl mx-auto px-6">
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-brass mb-2">
          Student Portal
        </p>

        <h1 className="font-display text-4xl text-ink mb-8">My Claims</h1>

        {/* Feedback banner — replaces alert() */}
        {feedback && (
          <div
            role="status"
            className={`mb-6 rounded-md border px-4 py-3 text-sm font-body flex items-center justify-between gap-4 ${
              feedback.type === "success"
                ? "bg-moss/10 border-moss/25 text-moss"
                : "bg-rust/10 border-rust/25 text-rust"
            }`}
          >
            {feedback.text}
            <button
              onClick={() => setFeedback(null)}
              className="text-xs opacity-60 hover:opacity-100"
              aria-label="Dismiss"
            >
              ✕
            </button>
          </div>
        )}

        {claims.length === 0 ? (
          <div className="bg-white rounded-lg border border-dashed border-ink/15 p-10 text-center">
            <p className="font-display text-lg text-ink/70 mb-1">
              No claim requests yet
            </p>
            <p className="font-mono text-xs uppercase tracking-wide text-ink/40">
              Browse found items to submit a claim
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {claims.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-lg border border-ink/[0.06] px-6 py-4 shadow-[0_15px_35px_-15px_rgba(27,36,48,0.25)]
                transition-shadow hover:shadow-[0_20px_40px_-15px_rgba(184,134,59,0.25)]"
              >
                <div className="flex items-center flex-wrap gap-x-8 gap-y-3">
                  {/* Title block */}
                  <div className="min-w-[180px]">
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45">
                      {item.category}
                    </p>
                    <h2 className="font-display text-xl text-ink leading-tight">
                      {item.title}
                    </h2>
                  </div>

                  <StatusBadge status={item.status} />

                  <div className="text-sm">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 mb-0.5">
                      Color
                    </span>
                    {item.color}
                  </div>

                  <div className="text-sm">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 mb-0.5">
                      Found Area
                    </span>
                    {item.foundArea}
                  </div>

                  {/* Actions / inline confirm — pushed to the end of the row */}
                  <div className="ml-auto">
                    {confirmId === item._id ? (
                      <div className="flex flex-wrap items-center gap-3 bg-rust/[0.06] border border-rust/20 rounded-md px-4 py-2">
                        <p className="font-body text-sm text-ink/80">
                          Cancel this claim?
                        </p>
                        <button
                          onClick={() => setConfirmId(null)}
                          disabled={cancellingId === item._id}
                          className="font-mono text-xs uppercase tracking-wide text-ink/50 hover:text-ink transition-colors"
                        >
                          No
                        </button>
                        <button
                          onClick={() => handleCancel(item._id)}
                          disabled={cancellingId === item._id}
                          className="font-mono text-xs uppercase tracking-wide text-white bg-rust hover:opacity-90
                          rounded px-3 py-1.5 transition-opacity disabled:opacity-50"
                        >
                          {cancellingId === item._id ? "Cancelling…" : "Yes"}
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center rounded-md border border-ink/10 divide-x divide-ink/10 overflow-hidden">
                        <Link
                          to={`/found-items/${item._id}`}
                          className="flex items-center gap-1.5 px-3.5 py-2 font-mono text-[11px] uppercase tracking-wide
                          text-ink/60 hover:bg-ink/[0.04] hover:text-brass transition-colors
                          focus:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:z-10"
                        >
                          <Eye size={13} strokeWidth={2} />
                          View
                        </Link>

                        {item.status === "VERIFICATION_PENDING" && (
                          <>
                            <Link
                              to={`/found-items/${item._id}/claim`}
                              className="flex items-center gap-1.5 px-3.5 py-2 font-mono text-[11px] uppercase tracking-wide
                              text-ink/60 hover:bg-ink/[0.04] hover:text-brass transition-colors
                              focus:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:z-10"
                            >
                              <Pencil size={13} strokeWidth={2} />
                              Edit
                            </Link>

                            <button
                              onClick={() => setConfirmId(item._id)}
                              className="flex items-center gap-1.5 px-3.5 py-2 font-mono text-[11px] uppercase tracking-wide
                              text-ink/60 hover:bg-rust/[0.08] hover:text-rust transition-colors
                              focus:outline-none focus-visible:ring-2 focus-visible:ring-rust focus-visible:z-10"
                            >
                              <X size={13} strokeWidth={2} />
                              Cancel
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyClaims;