import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>Tech that keeps up with you</h1>
        <p>Laptops, audio and desk gear, picked by Nexora.</p>
        <Link className="btn light" to="/products">Browse products</Link>
      </section>
      <h2>Featured products</h2>
      <div className="grid">{[1, 4, 7, 11, 13, 18].map((id) => <ProductCard key={id} product={products[id - 1]} />)}</div>
    </>
  );
}
