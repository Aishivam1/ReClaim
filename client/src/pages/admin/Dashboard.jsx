import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  UserCheck,
  UserCog,
  Shield,
  Package,
  Clock,
  CheckCircle2,
  Truck,
  Plus,
  ClipboardList,
} from "lucide-react";
import { getAdminDashboard } from "../../api/adminApi";

// ==================== Count-Up Hook ====================
function useCountUp(target) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (typeof target !== "number") return;
    let frame;
    const duration = 600;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return value;
}

// ==================== ✅ CORRECT statConfig (with totalKey) ====================
const statConfig = [
  // Total Users card – shows total only (no "of" sub-text)
  {
    key: "totalUsers",
    label: "Total Users",
    icon: Users,
    accent: "ink",
  },
  // Role cards – each shows count with "of totalUsers" sub-text
  {
    key: "totalStudents",
    label: "Students",
    icon: UserCheck,
    accent: "ink",
    totalKey: "totalUsers",
  },
  {
    key: "totalStaff",
    label: "Staff",
    icon: UserCog,
    accent: "brass",
    totalKey: "totalUsers",
  },
  {
    key: "totalAdmins",
    label: "Admins",
    icon: Shield,
    accent: "moss",
    totalKey: "totalUsers",
  },
  // Found Items card – shows active/total
  {
    key: "activeItems",
    label: "Found Items",
    icon: Package,
    accent: "ink",
    totalKey: "totalFoundItems",
  },
  // Other cards (no total)
  {
    key: "pendingClaims",
    label: "Pending Claims",
    icon: Clock,
    accent: "brass",
  },
  {
    key: "approvedClaims",
    label: "Approved Claims",
    icon: CheckCircle2,
    accent: "moss",
  },
  {
    key: "deliveredItems",
    label: "Delivered Items",
    icon: Truck,
    accent: "ink",
  },
];

// ==================== Accent Classes ====================
const ACCENT_CLASSES = {
  ink: { icon: "text-ink/50 bg-ink/[0.06]", value: "text-ink" },
  brass: { icon: "text-brass bg-brass/10", value: "text-ink" },
  moss: { icon: "text-moss bg-moss/10", value: "text-ink" },
};

// ==================== ✅ Updated StatCard (with total) ====================
function StatCard({ label, value, Icon, accent, total }) {
  const animatedValue = useCountUp(value ?? 0);
  const animatedTotal = useCountUp(total ?? 0);

  return (
    <div
      className="group bg-white rounded-lg border border-ink/[0.06] p-6
      shadow-[0_10px_30px_-15px_rgba(27,36,48,0.2)]
      hover:shadow-[0_16px_35px_-15px_rgba(184,134,59,0.3)] hover:-translate-y-0.5
      transition-all duration-300"
    >
      <div
        className={`inline-flex items-center justify-center w-10 h-10 rounded-md mb-4
        transition-transform duration-300 group-hover:scale-110 ${ACCENT_CLASSES[accent].icon}`}
      >
        <Icon size={18} strokeWidth={2} />
      </div>

      <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 mb-1">
        {label}
      </p>

      <p className={`font-display text-4xl font-medium tabular-nums ${ACCENT_CLASSES[accent].value}`}>
        {animatedValue}
      </p>

      {total !== undefined && (
        <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink/40 mt-1">
          of {animatedTotal} total
        </p>
      )}
    </div>
  );
}

// ==================== Main Admin Dashboard ====================
function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    setLoading(true);
    setError("");
    const response = await getAdminDashboard();

    if (response.success) {
      setStats(response.data);
    } else {
      setError(response.message || "Could not load dashboard data.");
    }
    setLoading(false);
  };

  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  // ---- Error state ----
  if (error) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center px-6">
        <div className="bg-white rounded-lg border border-rust/20 shadow-[0_20px_50px_-15px_rgba(27,36,48,0.25)] p-8 text-center max-w-sm">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-rust mb-2">
            Something went wrong
          </p>
          <p className="font-display text-lg text-ink mb-4">{error}</p>
          <button
            onClick={loadDashboard}
            className="font-mono text-xs uppercase tracking-wide text-brass hover:text-brass-dark transition-colors"
          >
            ↻ Try again
          </button>
        </div>
      </div>
    );
  }

  // ---- Loading state ----
  if (!stats) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-full border-2 border-brass/30 border-t-brass animate-spin" />
          <p className="font-mono text-sm tracking-wide text-ink/50">
            Loading dashboard…
          </p>
        </div>
      </div>
    );
  }

  // ---- Main render ----
  return (
    <div className="min-h-screen bg-parchment font-body">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass mb-2">
              Admin Console
            </p>
            <h1 className="font-display text-4xl font-medium text-ink leading-tight">
              System Dashboard
            </h1>
            <p className="text-ink/60 mt-1">
              Welcome back{user?.name ? `, ${user.name}` : ""} — oversee the
              entire platform.
            </p>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/40 border border-ink/10 rounded-full px-3 py-1.5 mt-1">
            {today}
          </span>
        </div>

        {/* ✅ Stats Grid with total support */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statConfig.map(({ key, label, icon, accent, totalKey }) => {
            const value = stats[key] ?? 0;
            const total = totalKey ? (stats[totalKey] ?? 0) : undefined;

            return (
              <StatCard
                key={key}
                label={label}
                value={value}
                total={total}
                Icon={icon}
                accent={accent}
              />
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3">
          <Link
            to="/admin/users"
            className="inline-flex items-center gap-2 bg-brass hover:bg-brass-dark text-white
            px-5 py-2.5 rounded-md font-display font-medium tracking-wide
            shadow-[0_10px_25px_-8px_rgba(184,134,59,0.5)] transition-all hover:-translate-y-0.5"
          >
            <Users size={16} strokeWidth={2.5} />
            Manage Users
          </Link>

          <Link
            to="/admin/reports"
            className="inline-flex items-center gap-2 border border-ink/15 text-ink/70 hover:border-brass hover:text-brass
            px-5 py-2.5 rounded-md font-mono text-xs uppercase tracking-wide transition-colors"
          >
            <ClipboardList size={15} strokeWidth={2} />
            View Reports
          </Link>

          <Link
            to="/admin/categories"
            className="inline-flex items-center gap-2 border border-ink/15 text-ink/70 hover:border-brass hover:text-brass
            px-5 py-2.5 rounded-md font-mono text-xs uppercase tracking-wide transition-colors"
          >
            <Package size={15} strokeWidth={2} />
            Manage Categories
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;