import { Icon, Logo } from "../components/Icon";
import { useState, type FormEvent } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const FEATURES = [
  "Laptops, audio, monitors and accessories in one store",
  "Check out and pay in a single step",
  "Follow every order and payment from your account",
];
const BARS = [22,38,30,56,44,72,52,84,60,92,66,78,48,64,36,54,28,42,24,34];
const EMPTY = { username: "", email: "", first_name: "", last_name: "", password: "" };
const LABELS = { first_name: "First name", last_name: "Last name", username: "Username", email: "Email", password: "Password" };

export default function LoginPage() {
  const { user, login, register } = useAuth();
  const [isRegister, setRegister] = useState(false);
  const [data, setData] = useState(EMPTY);
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  if (user) return <Navigate to="/" replace />;

  const fields = (Object.keys(LABELS) as (keyof typeof EMPTY)[])
    .filter((f) => isRegister || f === "username" || f === "password");

  async function submit(e: FormEvent) {
    e.preventDefault(); setError("");
    if (fields.some((f) => !data[f].trim())) return setError("Fill in all the fields.");
    setBusy(true);
    try { await (isRegister ? register(data) : login(data.username, data.password)); }
    catch (err) { setError((err as Error).message); }
    finally { setBusy(false); }
  }

  return (
    <div className="auth">
      <aside className="brand">
        <Logo />
        <div>
          <h1>Your next setup, one checkout away.</h1>
          <ul>{FEATURES.map((f) => <li key={f}><span>✓</span>{f}</li>)}</ul>
        </div>
        <div className="row bottom">
          <small>© 2026 Nexora</small>
          <div className="wave" aria-hidden="true">{BARS.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
        </div>
      </aside>
      <main>
        <form onSubmit={submit} noValidate>
          <span className="mobile"><Logo /></span>
          <h2>{isRegister ? "Create your account" : "Welcome back"}</h2>
          <p className="muted">{isRegister ? "Register to start shopping." : "Sign in to continue shopping."}</p>
          {error && <p className="error" role="alert">{error}</p>}
          {fields.map((f) => (
            <label key={f}>{LABELS[f]}
              <span className="field">
                <input value={data[f]} disabled={busy}
                  type={f === "password" && !show ? "password" : f === "email" ? "email" : "text"}
                  autoComplete={f === "password" ? (isRegister ? "new-password" : "current-password") : undefined}
                  onChange={(e) => setData({ ...data, [f]: e.target.value })} />
                {f === "password" && <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}><Icon name={show ? "eyeOff" : "eye"} /></button>}
              </span>
            </label>
          ))}
          <button className="btn" disabled={busy}>{busy ? "Please wait…" : isRegister ? "Create account" : "Sign in"}</button>
          <p className="muted center">{isRegister ? "Already registered?" : "No account?"}{" "}
            <button type="button" className="link" onClick={() => { setRegister(!isRegister); setError(""); }}>
              {isRegister ? "Sign in" : "Register"}</button></p>
        </form>
      </main>
    </div>
  );
}
