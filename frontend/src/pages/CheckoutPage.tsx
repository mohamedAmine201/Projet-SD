import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { money } from "../data/products";
import type { Order } from "../types";
import "../styles/checkout.css";

export default function CheckoutPage() {
  const { user } = useAuth();
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: [user?.first_name, user?.last_name].filter(Boolean).join(" "),
    phone: "",
    address: "",
    city: "",
  });
  const [fail, setFail] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (Object.values(form).some((v) => !v.trim()))
      return setError("Fill in all the delivery details.");
    setBusy(true);
    try {
      // The API only accepts items and simulate_failure: delivery details are not sent
      const order = await api<Order>("/orders/", {
        method: "POST",
        body: JSON.stringify({
          items: items.map(({ product: p, quantity }) => ({
            product_id: p.id,
            product_name: p.name,
            unit_price: p.price,
            quantity,
          })),
          simulate_failure: fail,
        }),
      });
      if (order.status === "CONFIRMED") {
        clear();
        navigate("/orders");
      } else
        setError(
          `Payment failed for order #${order.id}. Your cart is kept; trying again creates a new order.`,
        );
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  if (!items.length)
    return (
      <p className="muted">
        Your cart is empty. <Link to="/products">Go to the shop</Link>.
      </p>
    );

  const field = (
    key: keyof typeof form,
    label: string,
    autoComplete: string,
    type = "text",
  ) => (
    <label>
      {label}
      <input
        type={type}
        autoComplete={autoComplete}
        value={form[key]}
        disabled={busy}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
      />
    </label>
  );

  return (
    <>
      <h1>Checkout</h1>
      <form className="checkout" onSubmit={submit} noValidate>
        <section className="card">
          <h3>Delivery details</h3>
          {field("name", "Full name", "name")}
          {field("phone", "Phone number", "tel", "tel")}
          {field("address", "Address", "street-address")}
          {field("city", "City", "address-level2")}
        </section>
        <section className="card">
          <h3>Order summary</h3>
          {items.map(({ product: p, quantity }) => (
            <div key={p.id} className="row">
              <span>
                {quantity} × {p.name}
              </span>
              <span>{money(p.price * quantity)}</span>
            </div>
          ))}
          <div className="row total">
            <strong>Total</strong>
            <strong>{money(total)}</strong>
          </div>
          <label className="check">
            <input
              type="checkbox"
              checked={fail}
              onChange={(e) => setFail(e.target.checked)}
            />{" "}
            Simulate Payment Failure
          </label>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <button className="btn" disabled={busy}>
            {busy ? "Processing…" : `Pay ${money(total)}`}
          </button>
        </section>
      </form>
    </>
  );
}
