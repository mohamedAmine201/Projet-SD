import { useEffect, useState } from "react";
import { api, list } from "../api/client";
import { Icon } from "../components/Icon";
import StatusBadge from "../components/StatusBadge";
import { money, products } from "../data/products";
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
    <div className="narrow">
      <h1>Your orders</h1>
      <p className="muted">Follow the status of your orders here.</p>
      {error && <p className="error" role="alert">{error}</p>}
      {!orders && !error && <p className="muted">Loading…</p>}
      {orders?.length === 0 && <p className="muted">No orders yet.</p>}
      {orders?.map((o) => {
        const qty = o.items.reduce((s, i) => s + i.quantity, 0);
        const total = o.total_amount ?? o.items.reduce((s, i) => s + Number(i.unit_price) * i.quantity, 0);
        return (
          <article key={o.id} className="card order">
            <div className="row top">
              <div><h3>Order {o.id}</h3>{o.created_at && <small className="muted">Placed on {new Date(o.created_at).toLocaleDateString("en-US", { dateStyle: "medium" })}</small>}</div>
              <StatusBadge status={o.status} />
            </div>
            <div className="row">
              <div className="thumbs">{o.items.map((i, n) => {
                const image = products.find((p) => p.id === i.product_id)?.image;
                return image ? <img key={n} src={image} alt={i.product_name} title={i.product_name} /> : null;
              })}</div>
              <div className="sum"><small className="muted">{qty} {qty === 1 ? "item" : "items"}</small><strong>{money(total)}</strong></div>
            </div>
            <div className="row">
              <details><summary>View details</summary>
                {o.items.map((i, n) => <p key={n} className="muted">{i.quantity} × {i.product_name} at {money(i.unit_price)}</p>)}
              </details>
              {(o.status === "PENDING" || o.status === "PAYMENT_FAILED") &&
                <button className="btn ghost" onClick={() => cancel(o.id)}><Icon name="cancel" />Cancel order</button>}
            </div>
          </article>
        );
      })}
    </div>
  );
}
