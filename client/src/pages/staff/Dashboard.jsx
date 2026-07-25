import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Clock,
  CheckCircle2,
  Truck,
  Plus,
  ClipboardList,
} from "lucide-react";
import { getDashboard } from "../../api/staffApi";

// Same "Claim Ticket" theme — see THEME.md
// Each stat card gets one accent color, matching the meaning already
// established elsewhere: brass = needs attention, moss = positive/actionable,
// ink = neutral/informational (also how StatusBadge treats these statuses).

const STAT_CONFIG = [
  {
    key: "totalFoundItems",
    label: "Total Found Items",
    icon: Package,
    accent: "ink",
  },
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

const ACCENT_CLASSES = {
  ink: { icon: "text-ink/50 bg-ink/[0.06]", value: "text-ink" },
  brass: { icon: "text-brass bg-brass/10", value: "text-ink" },
  moss: { icon: "text-moss bg-moss/10", value: "text-ink" },
};

// Small count-up so the numbers feel alive on load instead of just appearing.
function useCountUp(target) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (typeof target !== "number") return;
    let frame;
    const duration = 600;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3)))); // ease-out
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return value;
}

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

      {/* Main number – active items */}
      <p
        className={`font-display text-4xl font-medium tabular-nums ${ACCENT_CLASSES[accent].value}`}
      >
        {animatedValue}
      </p>

      {/* "of X total" sub-text */}
      {total !== undefined && (
        <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink/50 mt-1">
          of {animatedTotal} total
        </p>
      )}
    </div>
  );
}

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    setError("");
    const response = await getDashboard();

    if (response.success) {
      setDashboard(response.data);
    } else {
      setError(response.message || "Could not load dashboard data.");
    }
  };

  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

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

  if (!dashboard) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 font-body">
          <div className="h-10 w-10 rounded-full border-2 border-brass/30 border-t-brass animate-spin" />
          <p className="text-sm tracking-wide text-ink/50 font-mono">
            Loading dashboard…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-parchment font-body">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass mb-2">
              Staff Console
            </p>
            <h1 className="font-display text-4xl font-medium text-ink leading-tight">
              Dashboard
            </h1>
            <p className="text-ink/60 mt-1">
              Welcome back{user?.name ? `, ${user.name}` : ""} — here's what's
              happening today.
            </p>
          </div>

          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/40 border border-ink/10 rounded-full px-3 py-1.5 mt-1">
            {today}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Custom card: Found Items with active/total */}
          <StatCard
            label="Found Items"
            value={dashboard.activeItems ?? 0}
            total={dashboard.totalFoundItems ?? 0}
            Icon={Package}
            accent="ink"
          />

          {/* Standard cards */}
          <StatCard
            label="Pending Claims"
            value={dashboard.pendingClaims ?? 0}
            Icon={Clock}
            accent="brass"
          />

          <StatCard
            label="Approved Claims"
            value={dashboard.approvedClaims ?? 0}
            Icon={CheckCircle2}
            accent="moss"
          />

          <StatCard
            label="Delivered Items"
            value={dashboard.deliveredItems ?? 0}
            Icon={Truck}
            accent="ink"
          />
        </div>

        {/* Quick actions — turns the dashboard into an actual hub, not a dead end */}
        <div className="flex flex-wrap gap-3">
          <Link
            to="/staff/found-items/new"
            className="inline-flex items-center gap-2 bg-brass hover:bg-brass-dark text-white
            px-5 py-2.5 rounded-md font-display font-medium tracking-wide
            shadow-[0_10px_25px_-8px_rgba(184,134,59,0.5)] transition-all hover:-translate-y-0.5"
          >
            <Plus size={16} strokeWidth={2.5} />
            Log Found Item
          </Link>

          <Link
            to="/staff/claims"
            className="inline-flex items-center gap-2 border border-ink/15 text-ink/70 hover:border-brass hover:text-brass
            px-5 py-2.5 rounded-md font-mono text-xs uppercase tracking-wide transition-colors"
          >
            <ClipboardList size={15} strokeWidth={2} />
            Review Claims
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
