import { useState } from "react";
import { useFinance } from "../hooks/useFinance";

export default function AuthPage({ setPage }) {
  const { login } = useFinance();
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const handleLogin = () => {
    const errs = {};
    if (!form.email) errs.email = "Email is required";
    if (!form.password) errs.password = "Password is required";
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    login({ name: form.email.split("@")[0], email: form.email });
    setPage("dashboard");
  };

  const handleRegister = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email) errs.email = "Email is required";
    if (!form.password || form.password.length < 6) errs.password = "Minimum 6 characters";
    if (form.password !== form.confirm) errs.confirm = "Passwords don't match";
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSuccess("Account created! You can now log in.");
    setTab("login");
  };

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <div className="auth-logo">
          <div
            className="logo-icon"
            style={{
              width: 44,
              height: 44,
              fontSize: 22,
              background: "linear-gradient(135deg, var(--accent), var(--accent2))",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            💎
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, letterSpacing: "-0.03em" }}>
              Finova
            </div>
            <div style={{ fontSize: 12, color: "var(--text3)" }}>Personal Finance Tracker</div>
          </div>
        </div>

        {success && (
          <div style={{ background: "var(--green-bg)", color: "var(--green)", padding: "12px 16px", borderRadius: 10, marginBottom: 20, fontSize: 13, fontWeight: 500 }}>
            ✓ {success}
          </div>
        )}

        <div className="auth-tabs">
          <button className={`auth-tab ${tab === "login" ? "active" : ""}`} onClick={() => setTab("login")}>
            Sign In
          </button>
          <button className={`auth-tab ${tab === "register" ? "active" : ""}`} onClick={() => setTab("register")}>
            Register
          </button>
        </div>

        {tab === "login" ? (
          <div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className={`form-input ${errors.email ? "error" : ""}`} type="email" value={form.email} onChange={(e) => set("email", e.target.value)} />
              {errors.email && <div className="form-error">{errors.email}</div>}
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input className={`form-input ${errors.password ? "error" : ""}`} type="password" value={form.password} onChange={(e) => set("password", e.target.value)} />
              {errors.password && <div className="form-error">{errors.password}</div>}
            </div>
            <button className="btn btn-primary w-full" onClick={handleLogin} style={{ width: "100%" }}>
              Sign In →
            </button>
            <div style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: "var(--text3)" }}>
              Demo: any email + password works
            </div>
          </div>
        ) : (
          <div>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className={`form-input ${errors.name ? "error" : ""}`} value={form.name} onChange={(e) => set("name", e.target.value)} />
              {errors.name && <div className="form-error">{errors.name}</div>}
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className={`form-input ${errors.email ? "error" : ""}`} type="email" value={form.email} onChange={(e) => set("email", e.target.value)} />
              {errors.email && <div className="form-error">{errors.email}</div>}
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input className={`form-input ${errors.password ? "error" : ""}`} type="password" value={form.password} onChange={(e) => set("password", e.target.value)} />
              {errors.password && <div className="form-error">{errors.password}</div>}
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input className={`form-input ${errors.confirm ? "error" : ""}`} type="password" value={form.confirm} onChange={(e) => set("confirm", e.target.value)} />
              {errors.confirm && <div className="form-error">{errors.confirm}</div>}
            </div>
            <button className="btn btn-primary w-full" onClick={handleRegister} style={{ width: "100%" }}>
              Create Account
            </button>
          </div>
        )}

        <button className="btn btn-ghost" style={{ width: "100%", marginTop: 12 }} onClick={() => setPage("dashboard")}>
          Continue without account →
        </button>
      </div>
    </div>
  );
}
