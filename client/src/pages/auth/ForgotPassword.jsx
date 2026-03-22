import React, { useState } from "react";
import { Link } from "react-router-dom";
import { forgotPassword } from "../../services/authService.js";
import { getError } from "../../utils/helpers.js";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      await forgotPassword({ email });
      setSuccess("Password reset link sent! Check your email.");
    } catch (err) {
      setError(getError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="relative w-full max-w-md">
        <div className="text-center mb-10">
          <Link to="/login" className="section-label">
            ← Back to Login
          </Link>
          <h1 className="text-4xl mt-4 mb-2" style={{ color: "#fdfaf4" }}>
            Forgot Password
          </h1>
          <p className="text-sm" style={{ color: "#ede0c4", opacity: 0.6 }}>
            Enter your email and we'll send a reset link
          </p>
        </div>

        <div className="glass-card p-8" style={{ border: "1px solid #2a2a3d" }}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="section-label">Email</label>
              <input
                className="input-field"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                required
              />
            </div>

            {error && (
              <p
                className="text-sm rounded-lg px-4 py-3"
                style={{
                  backgroundColor: "rgba(239,68,68,0.1)",
                  color: "#f87171",
                  border: "1px solid rgba(239,68,68,0.2)",
                }}
              >
                {error}
              </p>
            )}
            {success && (
              <p
                className="text-sm rounded-lg px-4 py-3"
                style={{
                  backgroundColor: "rgba(34,197,94,0.1)",
                  color: "#4ade80",
                  border: "1px solid rgba(34,197,94,0.2)",
                }}
              >
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5"
              style={{ opacity: loading ? 0.6 : 1 }}
            >
              {loading ? "Sending…" : "Send Reset Link"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
