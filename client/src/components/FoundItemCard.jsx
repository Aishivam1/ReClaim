import StatusBadge from "./StatusBadge";
import ItemImage from "./ItemImage";
import { Link } from "react-router-dom";

// Same "Claim Ticket" theme — see FoundItemDetails.jsx / FoundItems.jsx
// ink #1B2430 · parchment #F6F1E7 · panel #EFE9DA · brass #B8863B / #96692A
// display: Fraunces · body: Inter · mono: IBM Plex Mono

function FoundItemCard({ item }) {
  return (
    <div
      className="group bg-white rounded-lg border border-[#1B2430]/[0.06] overflow-hidden
      shadow-[0_8px_20px_-12px_rgba(27,36,48,0.25)]
      hover:shadow-[0_16px_35px_-15px_rgba(184,134,59,0.35)] hover:-translate-y-1
      transition-all duration-300"
    >
      {/* Item Image */}
      <div className="relative bg-[#EFE9DA]">
        <ItemImage image={item.image} category={item.category} />
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm font-['IBM_Plex_Mono'] text-[9px] uppercase tracking-[0.15em] text-[#1B2430]/60 px-2 py-1 rounded">
          {item.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h2 className="font-['Fraunces'] text-lg font-medium text-[#1B2430] leading-snug truncate">
          {item.title}
        </h2>

        <div className="mt-4 space-y-1.5 text-sm">
          <p className="text-[#1B2430]/70">
            <span className="font-['IBM_Plex_Mono'] text-[10px] uppercase tracking-[0.1em] text-[#1B2430]/40 mr-1.5">
              Color
            </span>
            {item.color}
          </p>
          <p className="text-[#1B2430]/70">
            <span className="font-['IBM_Plex_Mono'] text-[10px] uppercase tracking-[0.1em] text-[#1B2430]/40 mr-1.5">
              Area
            </span>
            {item.foundArea}
          </p>
          <p className="text-[#1B2430]/70">
            <span className="font-['IBM_Plex_Mono'] text-[10px] uppercase tracking-[0.1em] text-[#1B2430]/40 mr-1.5">
              Rack
            </span>
            {item.rackNumber || "—"}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-dashed border-[#1B2430]/15 flex justify-between items-center">
          <StatusBadge status={item.status} />

          <Link
            to={`/found-items/${item._id}`}
            className="inline-flex items-center gap-1 font-['IBM_Plex_Mono'] text-xs uppercase tracking-[0.1em]
            text-[#B8863B] hover:text-[#96692A] transition-colors"
          >
            View
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default FoundItemCard;