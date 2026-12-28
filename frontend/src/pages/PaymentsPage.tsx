import { useEffect, useState } from "react";
import { list } from "../api/client";
import StatusBadge from "../components/StatusBadge";
import { money } from "../data/products";
import type { Payment } from "../types";
import "../styles/payments.css";

const SMALL = "(max-width: 767px)";

export default function PaymentsPage() {
  const [rows, setRows] = useState<Payment[] | null>(null);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [small, setSmall] = useState(() => window.matchMedia(SMALL).matches);

  useEffect(() => {
    list<Payment>("/payments/")
      .then((data) =>
        setRows(
          [...data].sort(
            (a, b) => Date.parse(b.created_at) - Date.parse(a.created_at),
          ),
        ),
      )
      .catch((e) => setError(e.message));
  }, []);
  useEffect(() => {
    const mq = window.matchMedia(SMALL);
    const update = () => {
      setSmall(mq.matches);
      setPage(1);
    };
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const perPage = small ? 6 : 8;
  const pages = Math.ceil((rows?.length ?? 0) / perPage);
  const start = (page - 1) * perPage;
  const go = (n: number) => {
    setPage(n);
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      <h1>Payments</h1>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {!rows && !error && <p className="muted">Loading…</p>}
      {rows?.length === 0 && <p className="muted">No payments yet.</p>}
      {!!rows?.length && (
        <>
          <p className="muted">
            Showing {start + 1}–{Math.min(start + perPage, rows.length)} of{" "}
            {rows.length} payments
          </p>
          <div className="payments">
            <table>
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Idempotency key</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {rows.slice(start, start + perPage).map((p) => (
                  <tr key={p.id}>
                    <td data-label="Order">#{p.order_id}</td>
                    <td data-label="Amount">{money(p.amount)}</td>
                    <td data-label="Status">
                      <StatusBadge status={p.status} />
                    </td>
                    <td data-label="Idempotency key">
                      <code>{p.idempotency_key}</code>
                    </td>
                    <td data-label="Date">
                      {new Date(p.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {pages > 1 && (
            <div className="pager">
              <button
                aria-label="Previous page"
                disabled={page === 1}
                onClick={() => go(page - 1)}
              >
                ‹
              </button>
              <span className="muted">
                Page {page} of {pages}
              </span>
              <button
                aria-label="Next page"
                disabled={page === pages}
                onClick={() => go(page + 1)}
              >
                ›
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}
