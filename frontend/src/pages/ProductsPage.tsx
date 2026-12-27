import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

const categories = ["All", ...new Set(products.map((p) => p.category))];

export default function ProductsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const shown = products.filter((p) =>
    (category === "All" || p.category === category) &&
    `${p.name} ${p.description}`.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <>
      <h1>Products</h1>
      <div className="filters">
        <input type="search" placeholder="Search products" aria-label="Search products" value={query} onChange={(e) => setQuery(e.target.value)} />
        {categories.map((c) => <button key={c} className={c === category ? "btn" : "btn ghost"} onClick={() => setCategory(c)}>{c}</button>)}
      </div>
      {!shown.length && <p className="muted">No products match. Try another search or category.</p>}
      <div className="grid">{shown.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </>
  );
}
