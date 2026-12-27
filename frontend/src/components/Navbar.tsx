import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { logout } = useAuth();
  const { count, setOpen, clear } = useCart();
  return (
    <header className="nav">
      <strong className="logo">Nexora</strong>
      <nav>
        {["Home", "Products", "Orders", "Payments"].map((l) =>
          <NavLink key={l} to={l === "Home" ? "/" : `/${l.toLowerCase()}`} end>{l}</NavLink>)}
      </nav>
      <button className="btn ghost" onClick={() => setOpen(true)}>Cart <span className="count">{count}</span></button>
      <button className="btn ghost" onClick={async () => { await logout(); clear(); }}>Log out</button>
    </header>
  );
}
