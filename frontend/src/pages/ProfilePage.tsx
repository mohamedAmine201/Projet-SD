import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<"info" | "security">("info");
  const name = [user?.first_name, user?.last_name].filter(Boolean).join(" ") || user?.username || "";
  return (
    <div className="narrow">
      <div className="head">
        <Link to="/" aria-label="Back to home"><Icon name="back" /></Link>
        <div><h1>Profile</h1><p className="muted">Manage your account settings</p></div>
      </div>
      <div className="card profile">
        <div className="tabs">
          <button className={tab === "info" ? "on" : ""} onClick={() => setTab("info")}><Icon name="user" />Personal Information</button>
          <button className={tab === "security" ? "on" : ""} onClick={() => setTab("security")}><Icon name="lock" />Security</button>
        </div>
        {tab === "info" ? (
          <div className="panel">
            <div className="identity"><Icon name="user" /><div><strong>{name}</strong><br /><small className="muted">Client</small></div></div>
            <div className="pair">
              <label>Role<span className="readonly"><Icon name="shield" />Customer</span></label>
              <label>Member since<span className="readonly"><Icon name="calendar" />{user?.date_joined ? new Date(user.date_joined).toLocaleDateString("en-US", { dateStyle: "medium" }) : "Unknown"}</span></label>
            </div>
            <label>Name<input value={name} readOnly /></label>
            <label>Email<input value={user?.email ?? ""} readOnly /></label>
            <button className="btn" disabled>Save Changes</button>
            <small className="muted">Editing isn’t available yet.</small>
          </div>
        ) : (
          <div className="panel"><p className="muted">Password changes aren’t available yet.</p></div>
        )}
      </div>
    </div>
  );
}
