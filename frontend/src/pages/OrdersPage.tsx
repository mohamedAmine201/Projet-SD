import { useEffect, useState } from "react";
import { api, list } from "../api/client";
import { money } from "../data/products";
import type { Order } from "../types";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState("");
  const load = () => list<Order>("/orders/").then(setOrders).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  async function cancel(id: Order["id"]) {
    setError("");
    try { await api(`/orders/${id}/cancel/`, { method: "PATCH" }); await load(); }
    catch (e) { setError((e as Error).message); }
  }

  return (
    <>
      <h1>Orders</h1>
      {error && <p className="error" role="alert">{error}</p>}
      {!orders && !error && <p className="muted">Loading…</p>}
      {orders?.length === 0 && <p className="muted">No orders yet.</p>}
      {orders?.map((o) => (
        <article key={o.id} className="card">
          <div className="row"><h3>Order #{o.id}</h3><span className={`badge ${o.status}`}>{o.status}</span></div>
          {o.created_at && <small className="muted">{new Date(o.created_at).toLocaleString()}</small>}
          {o.items.map((i, n) => (
            <div key={n} className="row muted"><span>{i.quantity} × {i.product_name} at {money(i.unit_price)}</span>
              <span>{money(Number(i.unit_price) * i.quantity)}</span></div>
          ))}
          <div className="row"><strong>Total {money(o.total_amount ?? o.items.reduce((s, i) => s + Number(i.unit_price) * i.quantity, 0))}</strong>
            {(o.status === "PENDING" || o.status === "PAYMENT_FAILED") &&
              <button className="btn ghost" onClick={() => cancel(o.id)}>Cancel</button>}</div>
        </article>
      ))}
    </>
  );
}
