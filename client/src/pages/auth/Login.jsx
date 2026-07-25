import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../api/authApi";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const response = await login(formData);

    if (response.success) {
      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));

      if (response.user.role === "STUDENT") {
        navigate("/found-items");
      } else {
        navigate("/");
      }
    } else {
      setError(response.message || "Invalid email or password.");
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full border border-ink/15 rounded-md px-4 py-2.5 bg-white text-sm text-ink " +
    "placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-brass/40 focus:border-brass transition-colors";

  const labelClass =
    "block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45 mb-1.5";

  return (
    <div className="min-h-screen bg-parchment flex items-center justify-center px-6 py-12 font-body">
      <div className="w-full max-w-sm">
        {/* Ticket header */}
        <div className="text-center mb-8">
          <span className="inline-block w-2 h-2 rounded-full bg-brass mb-3" />
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass mb-2">
            Lost &amp; Found Registry
          </p>
          <h1 className="font-display text-3xl font-medium text-ink">Welcome back</h1>
          <p className="text-ink/50 text-sm mt-1">Sign in to continue</p>
        </div>

        <div className="bg-white rounded-lg border border-ink/[0.06] shadow-[0_20px_50px_-15px_rgba(27,36,48,0.25)] p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div
                role="alert"
                className="rounded-md border border-rust/25 bg-rust/10 text-rust text-sm px-4 py-2.5"
              >
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className={labelClass}>
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="password" className={labelClass}>
                Password
              </label>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-brass hover:bg-brass-dark text-white py-2.5 rounded-md
              font-display font-medium tracking-wide shadow-[0_10px_25px_-8px_rgba(184,134,59,0.5)]
              transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0
              focus:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2"
            >
              {submitting ? "Signing in…" : "Login"}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-ink/40 mt-6 font-mono uppercase tracking-wide">
          Trouble signing in? Contact the front desk.
        </p>
      </div>
    </div>
  );
}

export default Login;