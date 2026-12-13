
import { useState } from "react";
import { supabase } from "./supabaseClient";
import "./Auth.css";

function Auth({ onClose, onSuccess }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) throw error;

        if (data.session) {
          onSuccess?.(data.session.user);
          onClose();
        } else {
          setMessage("Account created! Check your email to confirm your account.");
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        onSuccess?.(data.user);
        onClose();
      }
    } catch (err) {
      setError(err.message || "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-overlay" onClick={onClose}>
      <section
        className="auth-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="auth-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <span className="auth-eyebrow">AFTERFORM / YOUR SPACE</span>

        <h2>
          {mode === "login" ? "Welcome back." : "Begin a new chapter."}
        </h2>

        <p className="auth-description">
          {mode === "login"
            ? "Sign in to continue your journey."
            : "Create an account to keep your creative journey connected."}
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="auth-email">EMAIL ADDRESS</label>
          <input
            id="auth-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />

          <label htmlFor="auth-password">PASSWORD</label>
          <input
            id="auth-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            minLength={6}
            required
          />

          {error && <p className="auth-error">{error}</p>}
          {message && <p className="auth-message">{message}</p>}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading
              ? "PLEASE WAIT..."
              : mode === "login"
                ? "SIGN IN ↗"
                : "CREATE ACCOUNT ↗"}
          </button>
        </form>

        <p className="auth-switch">
          {mode === "login" ? "New to AFTERFORM?" : "Already have an account?"}
          <button
            type="button"
            onClick={() => {
              setMode(mode === "login" ? "signup" : "login");
              setError("");
              setMessage("");
            }}
          >
            {mode === "login" ? "Create account" : "Sign in"}
          </button>
        </p>

        <button className="auth-guest" onClick={onClose}>
          CONTINUE AS GUEST
        </button>
      </section>
    </div>
  );
}

export default Auth;
