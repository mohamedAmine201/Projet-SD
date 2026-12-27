import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { useCart } from "../context/CartContext";
import { money } from "../data/products";
import type { Order } from "../types";

export default function CartDrawer() {
  const { items, total, open, setOpen, setQty, clear } = useCart();
  const [fail, setFail] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  if (!open) return null;

  async function checkout() {
    setBusy(true); setError("");
    try {
      const order = await api<Order>("/orders/", { method: "POST", body: JSON.stringify({
        items: items.map(({ product: p, quantity }) =>
          ({ product_id: p.id, product_name: p.name, unit_price: p.price, quantity })),
        simulate_failure: fail,
      }) });
      if (order.status === "CONFIRMED") { clear(); setOpen(false); navigate("/orders"); }
      else setError(`Payment failed for order #${order.id}. Your cart is kept; checking out again creates a new order.`);
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }

  return (
    <div className="overlay" onClick={() => setOpen(false)}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="row"><h2>Your cart</h2><button className="btn ghost" onClick={() => setOpen(false)}>Close</button></div>
        {!items.length && <p className="muted">Your cart is empty. Add something from Products.</p>}
        {items.map(({ product: p, quantity }) => (
          <div key={p.id} className="card">
            <div className="row"><span>{p.name}</span><strong>{money(p.price * quantity)}</strong></div>
            <div className="row">
              <div>
                <button className="btn ghost" aria-label="Decrease" onClick={() => setQty(p.id, quantity - 1)}>−</button>
                <span className="qty">{quantity}</span>
                <button className="btn ghost" aria-label="Increase" onClick={() => setQty(p.id, quantity + 1)}>+</button>
              </div>
              <button className="btn ghost" onClick={() => setQty(p.id, 0)}>Remove</button>
            </div>
          </div>
        ))}
        <div className="row"><span>Total</span><strong>{money(total)}</strong></div>
        <label><input type="checkbox" checked={fail} onChange={(e) => setFail(e.target.checked)} /> Simulate Payment Failure</label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn" disabled={busy || !items.length} onClick={checkout}>{busy ? "Processing…" : "Checkout & Pay"}</button>
      </aside>
    </div>
  );
}
