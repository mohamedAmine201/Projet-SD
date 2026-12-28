import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import ProductCard from "../components/ProductCard";
import { money, products } from "../data/products";
import "../styles/hero.css";

// Hero only: these are not part of the shop catalog. Images go in public/hero/
const HERO = [
  {
    name: "Studio Wireless Headphones",
    category: "Electronics",
    price: 129,
    tag: "Best seller",
    image: "/hero/headphones.webp",
  },
  {
    name: "Everyday Linen Shirt",
    price: 49,
    tag: "New",
    image: "/hero/shirt.webp",
  },
  { name: "Ceramic Pour-Over Set", price: 38, image: "/hero/pour-over.webp" },
];

export default function HomePage() {
  return (
    <>
      <section className="lead">
        <div>
          <span className="lead-pill">✦ New season, new arrivals</span>
          <h1>
            Everything you need, <em>delivered</em> to your door.
          </h1>
          <p>
            Electronics, fashion, home essentials and more. Order in minutes.
          </p>
          <div className="lead-actions">
            <Link className="btn" to="/products">
              Shop now →
            </Link>
            <Link className="btn ghost" to="/products">
              Browse categories
            </Link>
          </div>
          <small>
            <Icon name="truck" /> Free shipping over $75.00
          </small>
        </div>
        <div className="mosaic">
          {HERO.map((p) => (
            <figure key={p.name}>
              <img src={p.image} alt="" />
              {p.tag && <span className="tag">{p.tag}</span>}
              <figcaption>
                <div>
                  <strong>{p.name}</strong>
                  {p.category && <small>{p.category}</small>}
                </div>
                <b>{money(p.price)}</b>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <div className="section-head">
        <div>
          <span>Our products</span>
          <h2>Shop our products</h2>
          <p className="muted">A selection from our catalog.</p>
        </div>
        <Link to="/products">View all products →</Link>
      </div>
      <div className="grid">
        {[1, 4, 7, 11].map((id) => (
          <ProductCard key={id} product={products[id - 1]} />
        ))}
      </div>
    </>
  );
}
