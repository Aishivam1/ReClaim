// Same "Claim Ticket" theme — see FoundItemDetails.jsx / FoundItems.jsx / FoundItemCard.jsx
// Status colors are theme-derived tints, not stock Tailwind red/green/blue/yellow,
// so badges read as part of the same palette instead of a generic alert system.

const STATUS_CONFIG = {
  FOUND: {
    label: "Found",
    dot: "bg-[#4B6656]",
    classes: "bg-[#4B6656]/10 text-[#3A5245] border-[#4B6656]/20",
  },
  VERIFICATION_PENDING: {
    label: "Verification Pending",
    dot: "bg-[#B8863B]",
    classes: "bg-[#B8863B]/10 text-[#96692A] border-[#B8863B]/25",
  },
  CLAIMED: {
    label: "Claimed",
    dot: "bg-[#1B2430]",
    classes: "bg-[#1B2430]/[0.06] text-[#1B2430] border-[#1B2430]/15",
  },
  RETURNED: {
    label: "Returned",
    dot: "bg-[#1B2430]/40",
    classes: "bg-[#1B2430]/[0.04] text-[#1B2430]/50 border-[#1B2430]/10",
  },
};

const DEFAULT_CONFIG = {
  label: "Unknown",
  dot: "bg-[#A6512C]",
  classes: "bg-[#A6512C]/10 text-[#A6512C] border-[#A6512C]/25",
};

function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] || { ...DEFAULT_CONFIG, label: status || "Unknown" };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border
      font-['IBM_Plex_Mono'] text-[10px] uppercase tracking-[0.1em] ${config.classes}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  );
}

export default StatusBadge;