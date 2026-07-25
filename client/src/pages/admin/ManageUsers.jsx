import { useState, useEffect } from "react";
import { Search, Users } from "lucide-react";
import { getAllUsers, updateUserRole } from "../../api/adminApi";

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [updating, setUpdating] = useState(false);

  // Role change state
  const [changingRole, setChangingRole] = useState(null); // { userId, newRole }

  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    loadUsers();
  }, [page, search, roleFilter]);

  const loadUsers = async () => {
    setLoading(true);
    setError("");
    const response = await getAllUsers({
      search,
      role: roleFilter,
      page,
      limit: 10,
    });

    if (response.success) {
      setUsers(response.data);
      setTotalPages(response.totalPages || 1);
    } else {
      setError(response.message || "Failed to load users.");
    }
    setLoading(false);
  };

  const handleRoleChange = (userId, newRole) => {
    // Don't allow changing own role
    if (userId === user?._id) {
      setError("You cannot change your own role.");
      return;
    }
    setChangingRole({ userId, newRole });
  };

  const confirmRoleChange = async () => {
    if (!changingRole) return;

    setUpdating(true);
    setError("");

    const response = await updateUserRole(
      changingRole.userId,
      changingRole.newRole,
    );

    setUpdating(false);

    if (response.success) {
      // Update user in list locally
      setUsers((prev) =>
        prev.map((u) =>
          u._id === changingRole.userId
            ? { ...u, role: changingRole.newRole }
            : u,
        ),
      );
      setChangingRole(null);
    } else {
      setError(response.message || "Failed to update role.");
    }
  };

  const cancelRoleChange = () => {
    setChangingRole(null);
  };

  // Role badge styling
  const getRoleBadge = (role) => {
    const config = {
      STUDENT: { label: "Student", bg: "bg-ink/10", text: "text-ink" },
      STAFF: { label: "Staff", bg: "bg-brass/10", text: "text-brass" },
      ADMIN: { label: "Admin", bg: "bg-moss/10", text: "text-moss" },
    };
    const c = config[role] || config.STUDENT;
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wide ${c.bg} ${c.text}`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${c.text.replace("text", "bg")}`}
        />
        {c.label}
      </span>
    );
  };

  // Shared styles
  const selectClass =
    "w-full rounded-md border border-ink/15 px-3 py-2 text-sm text-ink " +
    "focus:outline-none focus:ring-2 focus:ring-brass/40 focus:border-brass transition-colors";

  const labelClass =
    "block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 mb-1.5";

  if (loading && users.length === 0) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-full border-2 border-brass/30 border-t-brass animate-spin" />
          <p className="font-mono text-sm tracking-wide text-ink/50">
            Loading users…
          </p>
        </div>
      </div>
    );
  }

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
              Manage Users
            </h1>
            <p className="text-ink/60 mt-1 text-sm">
              {users.length} user{users.length === 1 ? "" : "s"} found
            </p>
          </div>
        </div>

        {/* Toolbar */}
        <div className="bg-white rounded-lg shadow-[0_10px_30px_-15px_rgba(27,36,48,0.2)] border border-ink/[0.06] p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Search */}
            <div>
              <label className={labelClass}>Search</label>
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-2.5 text-ink/30"
                />
                <input
                  type="text"
                  placeholder="Name, email, ID…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className={`${selectClass} pl-9`}
                />
              </div>
            </div>

            {/* Role Filter */}
            <div>
              <label className={labelClass}>Filter by Role</label>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className={selectClass}
              >
                <option value="">All Roles</option>
                <option value="STUDENT">Student</option>
                <option value="STAFF">Staff</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mb-4 bg-rust/10 border border-rust/20 rounded-md p-3 text-rust font-body text-sm">
            {error}
          </div>
        )}

        {/* Users Table */}
        {users.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-ink/15 rounded-lg bg-white/40">
            <Users size={48} className="mx-auto text-ink/20 mb-3" />
            <p className="font-display text-xl text-ink/70 mb-1">
              No users found
            </p>
            <p className="text-sm text-ink/45">
              Try adjusting your search or filters.
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-ink/[0.06] overflow-hidden shadow-[0_10px_30px_-15px_rgba(27,36,48,0.15)]">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-panel border-b border-ink/10">
                  <tr>
                    <th className="text-left font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 px-6 py-3">
                      Name
                    </th>
                    <th className="text-left font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 px-6 py-3">
                      Email
                    </th>
                    <th className="text-left font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 px-6 py-3">
                      University ID
                    </th>
                    <th className="text-left font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 px-6 py-3">
                      Role
                    </th>
                    <th className="text-right font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 px-6 py-3">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/5">
                  {users.map((u) => {
                    const isSelf = u._id === user?._id;
                    const isChanging = changingRole?.userId === u._id;

                    return (
                      <tr
                        key={u._id}
                        className="hover:bg-ink/[0.02] transition-colors"
                      >
                        <td className="px-6 py-3.5">
                          <p className="font-body text-sm text-ink font-medium">
                            {u.name}
                          </p>
                        </td>
                        <td className="px-6 py-3.5">
                          <p className="font-body text-sm text-ink/70">
                            {u.email}
                          </p>
                        </td>
                        <td className="px-6 py-3.5">
                          <p className="font-body text-sm text-ink/70">
                            {u.userId || "—"}
                          </p>
                        </td>
                        <td className="px-6 py-3.5">{getRoleBadge(u.role)}</td>
                        <td className="px-6 py-3.5 text-right">
                          {isChanging ? (
                            <div className="flex items-center justify-end gap-3">
                              <span className="font-body text-xs text-ink/60">
                                Change to{" "}
                                <span className="font-semibold text-brass">
                                  {changingRole.newRole}
                                </span>
                                ?
                              </span>
                              <button
                                onClick={cancelRoleChange}
                                disabled={updating}
                                className="font-mono text-[10px] uppercase tracking-wide text-ink/50 hover:text-ink transition-colors disabled:opacity-50"
                              >
                                Cancel
                              </button>
                              <button
                                onClick={confirmRoleChange}
                                disabled={updating}
                                className={`font-mono text-[10px] uppercase tracking-wide text-white rounded px-2.5 py-1 transition-opacity disabled:opacity-50 ${
                                  changingRole.newRole === "ADMIN"
                                    ? "bg-moss hover:bg-[#3f584a]"
                                    : "bg-brass hover:bg-brass-dark"
                                }`}
                              >
                                {updating ? "Updating…" : "Confirm"}
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center justify-end gap-2">
                              {isSelf ? (
                                // Logged-in user
                                <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-ink/30">
                                  Your account
                                </span>
                              ) : u.role === "ADMIN" ? (
                                // Other admin users – protected, no actions
                                <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-moss/50">
                                  Protected
                                </span>
                              ) : isChanging ? (
                                // Role change confirmation
                                <div className="flex items-center justify-end gap-3">
                                  <span className="font-body text-xs text-ink/60">
                                    Change to{" "}
                                    <span className="font-semibold text-brass">
                                      {changingRole.newRole}
                                    </span>
                                    ?
                                  </span>
                                  <button
                                    onClick={cancelRoleChange}
                                    disabled={updating}
                                    className="font-mono text-[10px] uppercase tracking-wide text-ink/50 hover:text-ink transition-colors disabled:opacity-50"
                                  >
                                    Cancel
                                  </button>
                                  <button
                                    onClick={confirmRoleChange}
                                    disabled={updating}
                                    className={`font-mono text-[10px] uppercase tracking-wide text-white rounded px-2.5 py-1 transition-opacity disabled:opacity-50 ${
                                      changingRole.newRole === "ADMIN"
                                        ? "bg-moss hover:bg-[#3f584a]"
                                        : "bg-brass hover:bg-brass-dark"
                                    }`}
                                  >
                                    {updating ? "Updating…" : "Confirm"}
                                  </button>
                                </div>
                              ) : (
                                // Action buttons for non-admin users only
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    onClick={() =>
                                      handleRoleChange(u._id, "STUDENT")
                                    }
                                    className="px-2.5 py-1 rounded font-mono text-[9px] uppercase tracking-wide
        bg-ink/5 hover:bg-ink/10 text-ink/60 hover:text-ink transition-colors
        focus-visible:ring-2 focus-visible:ring-brass focus-visible:outline-none"
                                  >
                                    Student
                                  </button>
                                  <button
                                    onClick={() =>
                                      handleRoleChange(u._id, "STAFF")
                                    }
                                    className="px-2.5 py-1 rounded font-mono text-[9px] uppercase tracking-wide
        bg-ink/5 hover:bg-brass/10 text-ink/60 hover:text-brass transition-colors
        focus-visible:ring-2 focus-visible:ring-brass focus-visible:outline-none"
                                  >
                                    Staff
                                  </button>
                                </div>
                              )}
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-6 mt-6">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="px-5 py-2 rounded-md border border-ink/15 text-ink text-sm font-medium
              bg-white hover:border-brass hover:text-brass transition-colors
              disabled:opacity-40 disabled:hover:border-ink/15 disabled:hover:text-ink"
            >
              ← Previous
            </button>

            <span className="font-mono text-xs uppercase tracking-[0.15em] text-ink/50">
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="px-5 py-2 rounded-md bg-brass hover:bg-brass-dark text-white text-sm font-medium
              transition-colors disabled:opacity-40"
            >
              Next →
            </button>
          </div>
        )}

        {/* Footer reference */}
        <p className="mt-8 text-center font-mono text-[9px] uppercase tracking-[0.15em] text-ink/30">
          User Management · {new Date().toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}

export default ManageUsers;
