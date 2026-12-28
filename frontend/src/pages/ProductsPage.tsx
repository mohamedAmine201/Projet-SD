import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

const SMALL = "(max-width: 767px)";
const CATEGORIES = [
  "All categories",
  ...new Set(products.map((p) => p.category)),
];
const PRICES: [string, number, number][] = [
  ["Any price", 0, Infinity],
  ["Under $100", 0, 100],
  ["$100 to $250", 100, 250],
  ["$250 to $750", 250, 750],
  ["$750 and over", 750, Infinity],
];

export default function ProductsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [price, setPrice] = useState(0);
  const [sort, setSort] = useState("default");
  const [page, setPage] = useState(1);
  const [small, setSmall] = useState(() => window.matchMedia(SMALL).matches);
  useEffect(() => {
    const mq = window.matchMedia(SMALL);
    const update = () => {
      setSmall(mq.matches);
      setPage(1);
    };
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const PER_PAGE = small ? 6 : 8;

  const [, min, max] = PRICES[price];
  const found = products.filter(
    (p) =>
      (category === CATEGORIES[0] || p.category === category) &&
      p.price >= min &&
      p.price < max &&
      `${p.name} ${p.description}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  if (sort !== "default")
    found.sort((a, b) =>
      sort === "asc" ? a.price - b.price : b.price - a.price,
    );
  const pages = Math.ceil(found.length / PER_PAGE);
  const start = (page - 1) * PER_PAGE;
  const go = (n: number) => {
    setPage(n);
    window.scrollTo({ top: 0 });
  };

  const radios = (
    title: string,
    labels: string[],
    active: string,
    pick: (l: string) => void,
  ) => (
    <fieldset>
      <legend>{title}</legend>
      {labels.map((l) => (
        <label key={l} className={l === active ? "on" : ""}>
          <input
            type="radio"
            name={title}
            checked={l === active}
            onChange={() => {
              pick(l);
              setPage(1);
            }}
          />
          {l}
        </label>
      ))}
    </fieldset>
  );

  return (
    <>
      <div className="band">
        <h1>Shop</h1>
        <p className="muted">
          Everything we have, from laptops to desk essentials.
        </p>
      </div>
      <div className="shop">
        <aside className="filters">
          <h3>Filters</h3>
          {radios("Category", CATEGORIES, category, setCategory)}
          {radios(
            "Price",
            PRICES.map((p) => p[0]),
            PRICES[price][0],
            (l) => setPrice(PRICES.findIndex((p) => p[0] === l)),
          )}
        </aside>
        <section>
          <div className="toolbar">
            <input
              type="search"
              placeholder="Search products..."
              aria-label="Search products"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
            <select
              aria-label="Sort"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
            >
              <option value="default">Default</option>
              <option value="asc">Price: low to high</option>
              <option value="desc">Price: high to low</option>
            </select>
          </div>
          <p className="muted">
            {found.length
              ? `Showing ${start + 1}–${Math.min(start + PER_PAGE, found.length)} of ${found.length} products`
              : "No products match. Try another search or filter."}
          </p>
          <div className="grid three">
            {found.slice(start, start + PER_PAGE).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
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
              {Array.from({ length: pages }, (_, i) => (
                <button
                  key={i}
                  className={page === i + 1 ? "on" : ""}
                  onClick={() => go(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button
                aria-label="Next page"
                disabled={page === pages}
                onClick={() => go(page + 1)}
              >
                ›
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
