import { money } from "../data/products";
import { useCart } from "../context/CartContext";
import type { Product } from "../types";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <article className="card product">
      <img src={product.image} alt={product.name} />
      <small className="muted">{product.category}</small>
      <h3>{product.name}</h3>
      <p className="muted">{product.description}</p>
      <div className="row"><strong>{money(product.price)}</strong>
        <button className="btn" onClick={() => add(product)}>Add to Cart</button></div>
    </article>
  );
}
