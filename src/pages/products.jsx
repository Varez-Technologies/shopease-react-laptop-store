import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./products.css";

const allProducts = [
  { id: 1, name: "Dell XPS 13", price: 99990, rating: 4.5, badge: "Best Seller", brand: "Dell", image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80", desc: "Ultra-slim powerhouse with InfinityEdge display" },
  { id: 2, name: "Dell Inspiron 15", price: 62990, rating: 4.0, brand: "Dell", image: "https://images.unsplash.com/photo-1588702547919-26089e690ecc?w=400&q=80", desc: "Everyday performance with reliable build quality" },
  { id: 3, name: "HP Pavilion 15", price: 56990, rating: 4.2, brand: "HP", image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&q=80", desc: "Stylish design with premium features" },
  { id: 4, name: "HP Envy x360", price: 84990, rating: 4.4, badge: "Popular", brand: "HP", image: "https://images.unsplash.com/photo-1504707748692-419802cf939d?w=400&q=80", desc: "2-in-1 convertible with OLED touch display" },
  { id: 5, name: "Lenovo IdeaPad 3", price: 45990, rating: 4.1, brand: "Lenovo", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80", desc: "Budget-friendly with great battery life" },
  { id: 6, name: "Lenovo ThinkPad E14", price: 72990, rating: 4.6, badge: "Top Rated", brand: "Lenovo", image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&q=80", desc: "Business-grade durability & keyboard" },
  { id: 7, name: "Apple MacBook Air M2", price: 109990, rating: 4.8, badge: "Editor Choice", brand: "Apple", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80", desc: "Fanless design with blazing M2 chip performance" },
  { id: 8, name: "Apple MacBook Pro 14", price: 169990, rating: 4.9, badge: "Premium", brand: "Apple", image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&q=80", desc: "Pro-level performance with Liquid Retina XDR" },
];

const brands = ["All", "Dell", "HP", "Lenovo", "Apple"];
const sortOptions = [
  { label: "Default", value: "default" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Top Rated", value: "rating" },
];

function StarRating({ rating }) {
  return (
    <span className="stars">
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
      <span className="rating-num">{rating}</span>
    </span>
  );
}

function Products() {
  const [searchParams] = useSearchParams();
  const initialBrand = searchParams.get("brand") || "All";
  const [activeBrand, setActiveBrand] = useState(initialBrand);
  const [sort, setSort] = useState("default");
  const [search, setSearch] = useState("");

  let filtered = allProducts.filter((p) => {
    const matchBrand = activeBrand === "All" || p.brand === activeBrand;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchBrand && matchSearch;
  });

  if (sort === "price_asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "price_desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>All Laptops</h1>
        <p>{filtered.length} products found</p>
      </div>

      {/* Filters Bar */}
      <div className="filters-bar">
        <div className="brand-filters">
          {brands.map((b) => (
            <button
              key={b}
              className={`filter-btn ${activeBrand === b ? "active" : ""}`}
              onClick={() => setActiveBrand(b)}
            >
              {b}
            </button>
          ))}
        </div>
        <div className="right-filters">
          <input
            type="text"
            placeholder="🔍 Search laptops..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="sort-select">
            {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="no-results">
          <span>😕</span>
          <p>No laptops found. Try a different search or brand.</p>
        </div>
      ) : (
        <div className="prod-grid">
          {filtered.map((p) => (
            <div key={p.id} className="prod-card">
              {p.badge && <span className="badge">{p.badge}</span>}
              <img src={p.image} alt={p.name} />
              <div className="prod-body">
                <span className="brand-tag">{p.brand}</span>
                <h3>{p.name}</h3>
                <p className="prod-desc">{p.desc}</p>
                <StarRating rating={p.rating} />
                <div className="prod-footer">
                  <span className="price">Rs. {p.price.toLocaleString("en-IN")}</span>
                  <Link to={`/products/${p.id}`} className="btn-view">View →</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;
