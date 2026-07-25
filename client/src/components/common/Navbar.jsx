import { Link, useLocation } from "react-router-dom";

// Same "Claim Ticket" theme — see index.css for the shared token definitions.

function Navbar() {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));
  const isActive = location.pathname.startsWith("/found-items");
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-dashed border-ink/15">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          to={
            user?.role === "STAFF"
              ? "/staff/dashboard"
              : user?.role === "ADMIN"
                ? "/admin/dashboard"
                : "/found-items"
          }
          className="flex items-center gap-2 group"
        >
          <span className="w-2 h-2 rounded-full bg-brass" />
          <span className="font-display text-lg font-medium text-ink tracking-tight">
            Lost &amp; Found
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          {user?.role === "STUDENT" && (
            <>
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
            </>
          )}

          {user?.role === "STAFF" && (
            <>
              <Link
                to="/staff/dashboard"
                className="font-mono text-xs uppercase tracking-wide text-ink/60 hover:text-brass"
              >
                Dashboard
              </Link>

              <Link
                to="/found-items"
                className="font-mono text-xs uppercase tracking-wide text-ink/60 hover:text-brass"
              >
                Manage Items
              </Link>

              <Link
                to="/staff/claims"
                className="font-mono text-xs uppercase tracking-wide text-ink/60 hover:text-brass"
              >
                Claims{" "}
              </Link>
            </>
          )}
          {user?.role === "ADMIN" && (
            <>
              <Link
                to="/admin/dashboard"
                className="font-mono text-xs uppercase tracking-wide text-ink/60 hover:text-brass"
              >
                Dashboard
              </Link>

              <Link
                to="/admin/users"
                className="font-mono text-xs uppercase tracking-wide text-ink/60 hover:text-brass"
              >
                Manage Users
              </Link>

              <Link
                to="/admin/reports"
                className="font-mono text-xs uppercase tracking-wide text-ink/60 hover:text-brass"
              >
                View Reports
              </Link>

              <Link
                to="/admin/categories"
                className="font-mono text-xs uppercase tracking-wide text-ink/60 hover:text-brass"
              >
                Manage Categories
              </Link>
            </>
          )}

          {!user ? (
            <Link
              to="/login"
              className="font-mono text-xs uppercase tracking-wide text-ink/60 hover:text-brass"
            >
              Login
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="font-mono text-xs uppercase tracking-wide text-ink/60 hover:text-rust"
            >
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
