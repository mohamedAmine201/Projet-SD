import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { Icon, Logo } from "./Icon";
import "../styles/navbar.css";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count, setOpen, clear } = useCart();
  const [menu, setMenu] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setMenu(false);
    setDrawer(false);
  }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);
  const signOut = async () => {
    await logout();
    clear();
  };
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        setDrawer(false);
      }
    };
    window.addEventListener("scroll", onScroll);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      <header className={scrolled ? "nav floating" : "nav"}>
        <div className="nav-inner">
          <button
            className="burger"
            aria-label="Open navigation"
            aria-expanded={drawer}
            onClick={() => setDrawer(true)}
          >
            <svg
              className="icon"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <Link to="/">
            <Logo />
          </Link>
          <nav>
            <NavLink to="/products">Shop</NavLink>
            <NavLink to="/orders">Orders</NavLink>
            <NavLink to="/payments">Payments</NavLink>
          </nav>
          <button
            className="avatar"
            aria-label="Account menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {user?.username.charAt(0).toUpperCase()}
          </button>
          <button
            className="cart-btn"
            aria-label={`Cart, ${count} items`}
            onClick={() => setOpen(true)}
          >
            <Icon name="bag" />
            {count > 0 && <span>{count}</span>}
          </button>
          {menu && (
            <>
              <div className="backdrop" onClick={() => setMenu(false)} />
              <div className="menu">
                <div className="who">
                  <strong>{user?.first_name || user?.username}</strong>
                  <small>{user?.email}</small>
                </div>
                <Link to="/profile">
                  <Icon name="user" />
                  Profile
                </Link>
                <Link to="/orders">
                  <Icon name="box" />
                  My orders
                </Link>
                <button onClick={signOut}>
                  <Icon name="out" />
                  Sign out
                </button>
              </div>
            </>
          )}
        </div>
      </header>
      <div
        className={drawer ? "side open" : "side"}
        onClick={() => setDrawer(false)}
      >
        <aside aria-label="Navigation" onClick={(e) => e.stopPropagation()}>
          <div className="side-head">
            <Logo />
            <button
              aria-label="Close navigation"
              onClick={() => setDrawer(false)}
            >
              <Icon name="x" />
            </button>
          </div>
          {[
            ["/", "Home"],
            ["/products", "Shop"],
            ["/orders", "Orders"],
            ["/payments", "Payments"],
          ].map(([to, label]) => (
            <NavLink key={to} to={to} end onClick={() => setDrawer(false)}>
              {label}
            </NavLink>
          ))}
          <div className="side-foot">
            <div className="side-who">
              <strong>{user?.first_name || user?.username}</strong>
              <small>{user?.email}</small>
            </div>
            <NavLink to="/profile" onClick={() => setDrawer(false)}>
              <Icon name="user" />
              Profile
            </NavLink>
            <button onClick={signOut}>
              <Icon name="out" />
              Sign out
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
