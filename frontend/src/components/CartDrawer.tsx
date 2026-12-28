import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { money } from "../data/products";
import { Icon } from "./Icon";

export default function CartDrawer() {
  const { items, count, total, open, setOpen, setQty } = useCart();
  const navigate = useNavigate();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const left = Math.max(0, 75 - total);

  return (
    <div
      className={open ? "overlay open" : "overlay"}
      onClick={() => setOpen(false)}
    >
      <aside
        className="drawer"
        role="dialog"
        aria-label="Your cart"
        onClick={(e) => e.stopPropagation()}
      >
        <header>
          <strong>Your cart ({count})</strong>
          <button
            className="plain"
            aria-label="Close cart"
            onClick={() => setOpen(false)}
          >
            <Icon name="x" />
          </button>
        </header>
        <div className="lines">
          {!items.length && (
            <p className="muted">
              Your cart is empty. Add something from the shop.
            </p>
          )}
          {items.map(({ product: p, quantity }) => (
            <div key={p.id} className="line">
              <div className="thumb">
                <Icon name="box" />
              </div>
              <div className="line-body">
                <div className="row">
                  <span>{p.name}</span>
                  <button
                    className="plain"
                    aria-label={`Remove ${p.name}`}
                    onClick={() => setQty(p.id, 0)}
                  >
                    <Icon name="trash" />
                  </button>
                </div>
                <div className="row">
                  <div className="stepper">
                    <button
                      aria-label="Decrease"
                      disabled={quantity === 1}
                      onClick={() => setQty(p.id, quantity - 1)}
                    >
                      −
                    </button>
                    <span>{quantity}</span>
                    <button
                      aria-label="Increase"
                      onClick={() => setQty(p.id, quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <span>{money(p.price * quantity)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <footer>
          {!!items.length && (
            <>
              <p className="ship">
                <Icon name="truck" />
                {left
                  ? `${money(left)} away from free shipping`
                  : "You've unlocked free shipping"}
              </p>
              <div className="meter">
                <i style={{ width: `${Math.min(100, total / 0.75)}%` }} />
              </div>
            </>
          )}
          <div className="row">
            <strong>Subtotal</strong>
            <strong>{money(total)}</strong>
          </div>
          <div className="actions">
            <button className="btn ghost" onClick={() => setOpen(false)}>
              Keep shopping
            </button>
            <button
              className="btn"
              disabled={!items.length}
              onClick={() => {
                setOpen(false);
                navigate("/checkout");
              }}
            >
              Checkout
            </button>
          </div>
        </footer>
      </aside>
    </div>
  );
}
