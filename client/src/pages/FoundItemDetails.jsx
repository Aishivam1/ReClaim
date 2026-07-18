import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemImage from "../components/ItemImage";
import { getFoundItemById } from "../api/foundItemApi";
import StatusBadge from "../components/StatusBadge";
import { Link } from "react-router-dom";

/**
 * THEME — "Claim Ticket"
 * ------------------------------------------------------------------
 * A lost & found item reads like a claim ticket at a property desk:
 * a stamped reference, a perforated stub, and a signature to collect it.
 *
 * Color tokens (also usable in tailwind.config.js under theme.extend.colors):
 *   ink:       #1B2430  → headings, primary text
 *   parchment: #F6F1E7  → page background
 *   panel:     #EFE9DA  → image / secondary panel background
 *   brass:     #B8863B  → accent, links, primary action
 *   brassDark: #96692A  → accent hover state
 *   moss:      #4B6656  → quiet secondary accent (unused here, reserved for "resolved" states)
 *
 * Type tokens:
 *   display → "Fraunces"        (headings, ticket-stamp feel)
 *   body    → "Inter"           (paragraphs, labels)
 *   mono    → "IBM Plex Mono"   (reference codes, meta labels — stamped/typewriter feel)
 *
 * Signature element: a perforated "ticket stub" seam between the photo
 * and the details, complete with punched notches — echoing a real
 * claim ticket you'd tear at a lost & found counter.
 * ------------------------------------------------------------------
 */

function FoundItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    // Load theme fonts once. Move these <link> tags into index.html
    // for production so every page shares the same theme.
    const links = [
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&display=swap",
      "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap",
    ];
    links.forEach((href) => {
      if (!document.querySelector(`link[href="${href}"]`)) {
        const el = document.createElement("link");
        el.rel = "stylesheet";
        el.href = href;
        document.head.appendChild(el);
      }
    });

    loadItem();
  }, []);

  const loadItem = async () => {
    const response = await getFoundItemById(id);
    setItem(response.data);
  };

  if (!item) {
    return (
      <div className="min-h-screen bg-[#F6F1E7] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 font-['Inter']">
          <div className="h-10 w-10 rounded-full border-2 border-[#B8863B]/30 border-t-[#B8863B] animate-spin" />
          <p className="text-sm tracking-wide text-[#1B2430]/50 font-['IBM_Plex_Mono']">
            Retrieving ticket…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F1E7] py-12 font-['Inter']">
      <div className="max-w-5xl mx-auto px-6">
        {/* Back Button */}
        <button
          onClick={() => window.history.back()}
          className="group mb-8 inline-flex items-center gap-2 text-xs font-['IBM_Plex_Mono'] uppercase tracking-[0.15em] text-[#1B2430]/60 hover:text-[#B8863B] transition-colors"
        >
          <span className="transition-transform group-hover:-translate-x-1">
            ←
          </span>
          Back to Found Items
        </button>

        {/* Card */}
        <div className="relative bg-white rounded-lg shadow-[0_20px_50px_-15px_rgba(27,36,48,0.25)] border border-[#1B2430]/[0.06]">
          <div className="grid md:grid-cols-2">
            {/* Left — Image / Stub */}
            <div className="relative p-10 bg-[#EFE9DA] flex flex-col items-center justify-center md:rounded-l-lg overflow-hidden">
              {/* stamp label */}
              <div className="absolute top-6 left-6 -rotate-3 border border-[#1B2430]/20 rounded px-3 py-1 font-['IBM_Plex_Mono'] text-[10px] uppercase tracking-[0.2em] text-[#1B2430]/50">
                Ref · {item._id ? String(item._id).slice(-6) : "N/A"}
              </div>

              <div className="mt-8 w-full flex justify-center">
                <ItemImage image={item.image} category={item.category} />
              </div>
            </div>

            {/* Perforated seam — desktop: vertical, mobile: horizontal */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 border-l-2 border-dashed border-[#1B2430]/15"
            />
            <div
              aria-hidden="true"
              className="hidden md:block absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#F6F1E7] border border-[#1B2430]/10"
            />
            <div
              aria-hidden="true"
              className="hidden md:block absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#F6F1E7] border border-[#1B2430]/10"
            />
            <div
              aria-hidden="true"
              className="md:hidden border-t-2 border-dashed border-[#1B2430]/15 mx-8"
            />

            {/* Right — Details */}
            <div className="p-10">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <p className="font-['IBM_Plex_Mono'] text-[11px] uppercase tracking-[0.2em] text-[#B8863B] mb-2">
                    Found Item · {item.category}
                  </p>
                  <h1 className="font-['Fraunces'] text-4xl font-medium text-[#1B2430] leading-tight">
                    {item.title}
                  </h1>
                </div>

                <StatusBadge status={item.status} />
              </div>

              <div className="my-8 border-t border-dashed border-[#1B2430]/15" />

              <div className="grid grid-cols-2 gap-y-6 gap-x-8">
                {[
                  ["Brand", item.brand || "—"],
                  ["Color", item.color],
                  ["Found Area", item.foundArea],
                  ["Rack Number", item.rackNumber || "—"],
                  ["Found Date", new Date(item.foundDate).toLocaleDateString()],
                  ["Received By", item.receivedBy],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="font-['IBM_Plex_Mono'] text-[10px] uppercase tracking-[0.15em] text-[#1B2430]/45 mb-1">
                      {label}
                    </p>
                    <p className="font-semibold text-[#1B2430]">{value}</p>
                  </div>
                ))}
              </div>

              <div className="my-8 border-t border-dashed border-[#1B2430]/15" />

              <h2 className="font-['Fraunces'] text-xl font-medium text-[#1B2430] mb-3">
                Description
              </h2>
              <p className="text-[#1B2430]/70 leading-7">{item.description}</p>

              <Link
                to={`/found-items/${item._id}/claim`}
                className="block mt-10 w-full bg-brass hover:bg-brass-dark text-white py-3.5 rounded-md text-center font-display font-medium transition"
              >
                Claim This Item
              </Link>
              <p className="mt-3 text-center text-xs text-[#1B2430]/40 font-['Inter']">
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
