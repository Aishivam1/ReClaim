import { useEffect, useState } from "react";
import { getReports } from "../../api/adminApi";
import {
  PieChart,
  Users,
  Package,
  Clock,
  CheckCircle2,
  Truck,
  Calendar,
} from "lucide-react";

function Reports() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    setLoading(true);
    setError("");
    const response = await getReports();

    if (response.success) {
      setData(response.data);
    } else {
      setError(response.message || "Failed to load reports.");
    }
    setLoading(false);
  };

  // Helper to get status label and color
  const getStatusInfo = (status) => {
    const map = {
      FOUND: { label: "Found", color: "text-ink", bg: "bg-ink/10", icon: Package },
      VERIFICATION_PENDING: {
        label: "Verification Pending",
        color: "text-brass",
        bg: "bg-brass/10",
        icon: Clock,
      },
      CLAIM_APPROVED: {
        label: "Approved",
        color: "text-moss",
        bg: "bg-moss/10",
        icon: CheckCircle2,
      },
      DELIVERED: {
        label: "Delivered",
        color: "text-ink/60",
        bg: "bg-ink/5",
        icon: Truck,
      },
    };
    return map[status] || map.FOUND;
  };

  // Helper to get role label and color
  const getRoleInfo = (role) => {
    const map = {
      STUDENT: { label: "Students", color: "text-ink", bg: "bg-ink/10" },
      STAFF: { label: "Staff", color: "text-brass", bg: "bg-brass/10" },
      ADMIN: { label: "Admins", color: "text-moss", bg: "bg-moss/10" },
    };
    return map[role] || map.STUDENT;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-full border-2 border-brass/30 border-t-brass animate-spin" />
          <p className="font-mono text-sm tracking-wide text-ink/50">
            Generating reports…
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center px-6">
        <div className="bg-white rounded-lg border border-rust/20 shadow-[0_20px_50px_-15px_rgba(27,36,48,0.25)] p-8 text-center max-w-sm">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-rust mb-2">
            Error
          </p>
          <p className="font-display text-lg text-ink mb-4">{error}</p>
          <button
            onClick={loadReports}
            className="font-mono text-xs uppercase tracking-wide text-brass hover:text-brass-dark transition-colors"
          >
            ↻ Try again
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <p className="text-ink/60">No report data available.</p>
      </div>
    );
  }

  // Calculate totals for percentages
  const statusTotal = data.statusStats?.reduce((sum, s) => sum + s.count, 0) || 0;
  const roleTotal = data.roleStats?.reduce((sum, r) => sum + r.count, 0) || 0;

  return (
    <div className="min-h-screen bg-parchment font-body">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass mb-2">
              Admin Console
            </p>
            <h1 className="font-display text-3xl font-medium text-ink">
              System Reports
            </h1>
            <p className="text-ink/60 mt-1 text-sm">
              Overview of system activity and statistics
            </p>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/40 border border-ink/10 rounded-full px-3 py-1.5">
            {new Date().toLocaleDateString()}
          </span>
        </div>

        {/* ===== STATUS STATS ===== */}
        <div className="mb-10">
          <h2 className="font-display text-xl font-medium text-ink mb-4">
            Items by Status
          </h2>
          <div className="bg-white rounded-lg border border-ink/[0.06] p-6 shadow-[0_10px_30px_-15px_rgba(27,36,48,0.15)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {data.statusStats && data.statusStats.length > 0 ? (
                data.statusStats.map((stat) => {
                  const info = getStatusInfo(stat._id);
                  const percentage = statusTotal > 0 ? Math.round((stat.count / statusTotal) * 100) : 0;
                  const Icon = info.icon;

                  return (
                    <div
                      key={stat._id}
                      className="bg-panel rounded-lg p-4 border border-ink/5"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className={`inline-flex items-center gap-2 ${info.color}`}>
                          <Icon size={16} strokeWidth={2} />
                          <span className="font-mono text-[10px] uppercase tracking-[0.1em]">
                            {info.label}
                          </span>
                        </div>
                        <span className={`font-display text-2xl font-medium ${info.color}`}>
                          {stat.count}
                        </span>
                      </div>
                      <div className="w-full bg-ink/10 rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full ${info.color.replace("text", "bg")}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <p className="text-right font-mono text-[9px] text-ink/30 mt-1">
                        {percentage}%
                      </p>
                    </div>
                  );
                })
              ) : (
                <p className="text-ink/40 col-span-full text-center py-4">
                  No status data available
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-dashed border-ink/15 my-8" />

        {/* ===== ROLE STATS – with "of total" ===== */}
        <div className="mb-10">
          <h2 className="font-display text-xl font-medium text-ink mb-4">
            Users by Role
          </h2>
          <div className="bg-white rounded-lg border border-ink/[0.06] p-6 shadow-[0_10px_30px_-15px_rgba(27,36,48,0.15)]">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {data.roleStats && data.roleStats.length > 0 ? (
                data.roleStats.map((stat) => {
                  const info = getRoleInfo(stat._id);

                  return (
                    <div
                      key={stat._id}
                      className="bg-panel rounded-lg p-4 border border-ink/5 text-center"
                    >
                      <div className={`font-display text-3xl font-medium ${info.color}`}>
                        {stat.count}
                      </div>
                      <p className={`font-mono text-[10px] uppercase tracking-[0.15em] ${info.color}`}>
                        {info.label}
                      </p>
                      <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink/40 mt-1">
                        of {roleTotal} total
                      </p>
                    </div>
                  );
                })
              ) : (
                <p className="text-ink/40 col-span-full text-center py-4">
                  No role data available
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-dashed border-ink/15 my-8" />

        {/* ===== CLAIMS TIMELINE ===== */}
        <div>
          <h2 className="font-display text-xl font-medium text-ink mb-4">
            Claims Timeline (Last 7 Days)
          </h2>
          <div className="bg-white rounded-lg border border-ink/[0.06] p-6 shadow-[0_10px_30px_-15px_rgba(27,36,48,0.15)]">
            {data.claimsTimeline && data.claimsTimeline.length > 0 ? (
              <div className="space-y-3">
                {data.claimsTimeline.map((day) => (
                  <div key={day._id} className="flex items-center gap-4">
                    <div className="w-32 shrink-0">
                      <span className="font-mono text-[11px] text-ink/60">
                        {new Date(day._id).toLocaleDateString(undefined, {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="flex-1 flex items-center gap-3">
                      <div className="flex-1 h-2 bg-ink/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-brass rounded-full transition-all duration-500"
                          style={{
                            width: `${Math.min((day.count / 5) * 100, 100)}%`,
                          }}
                        />
                      </div>
                      <span className="font-mono text-sm font-medium text-ink/70 w-8 text-right">
                        {day.count}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar size={32} className="mx-auto text-ink/20 mb-3" />
                <p className="font-body text-ink/40">No claims in the last 7 days</p>
              </div>
            )}

            {/* Summary footer */}
            {data.claimsTimeline && data.claimsTimeline.length > 0 && (
              <div className="mt-6 pt-4 border-t border-dashed border-ink/15">
                <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-ink/30 text-center">
                  Total claims in last 7 days:{" "}
                  <span className="font-semibold text-ink/60">
                    {data.claimsTimeline.reduce((sum, d) => sum + d.count, 0)}
                  </span>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer reference */}
        <p className="mt-10 text-center font-mono text-[9px] uppercase tracking-[0.15em] text-ink/30">
          Report generated · {new Date().toLocaleString()}
        </p>
      </div>
    </div>
  );
}

export default Reports;