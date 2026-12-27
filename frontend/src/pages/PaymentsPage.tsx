import { useEffect, useState } from "react";
import { list } from "../api/client";
import { money } from "../data/products";
import type { Payment } from "../types";

export default function PaymentsPage() {
  const [rows, setRows] = useState<Payment[] | null>(null);
  const [error, setError] = useState("");
  useEffect(() => { list<Payment>("/payments/").then(setRows).catch((e) => setError(e.message)); }, []);
  return (
    <>
      <h1>Payments</h1>
      {error && <p className="error" role="alert">{error}</p>}
      {!rows && !error && <p className="muted">Loading…</p>}
      {rows?.length === 0 && <p className="muted">No payments yet.</p>}
      {!!rows?.length && (
        <div className="card scroll"><table>
          <thead><tr><th>Order</th><th>Amount</th><th>Status</th><th>Idempotency key</th><th>Date</th></tr></thead>
          <tbody>{rows.map((p) => (
            <tr key={p.id}><td>#{p.order_id}</td><td>{money(p.amount)}</td>
              <td><span className={`badge ${p.status}`}>{p.status}</span></td>
              <td><code>{p.idempotency_key}</code></td><td>{new Date(p.created_at).toLocaleString()}</td></tr>
          ))}</tbody>
        </table></div>
      )}
    </>
  );
}
