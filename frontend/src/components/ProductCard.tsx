import { money } from "../data/products";
import { useCart } from "../context/CartContext";
import type { Product } from "../types";
import { Icon } from "./Icon";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <article className="card product">
      <div className="media">
        <img src={product.image} alt="" />
        <button className="btn add" aria-label={`Add ${product.name} to cart`} onClick={() => add(product)}><Icon name="bag" /></button>
      </div>
      <div className="info">
        <small className="muted">{product.category}</small>
        <h3 title={product.name}>{product.name}</h3>
        <strong>{money(product.price)}</strong>
      </div>
    </article>
  );
}
