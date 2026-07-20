import { Link, useLocation } from "react-router-dom";

// Same "Claim Ticket" theme — see index.css for the shared token definitions.

function Navbar() {
  const location = useLocation();
  const isActive = location.pathname.startsWith("/found-items");

  return (
    <header className="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b border-dashed border-ink/15">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/found-items" className="flex items-center gap-2 group">
          <span className="w-2 h-2 rounded-full bg-brass" />
          <span className="font-display text-lg font-medium text-ink tracking-tight">
            Lost &amp; Found
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            to="/found-items"
            className="font-mono text-xs uppercase tracking-wide text-ink/60 hover:text-brass"
          >
            Found Items
          </Link>

          <Link
            to="/my-claims"
            className="font-mono text-xs uppercase tracking-wide text-ink/60 hover:text-brass"
          >
            My Claims
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
