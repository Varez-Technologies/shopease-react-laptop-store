import { Link } from "react-router-dom";
import "./home.css";

const featuredProducts = [
  {
    id: 1,
    name: "Dell XPS 13",
    price: "Rs. 99,990",
    rating: 4.5,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80",
    category: "Dell",
  },
  {
    id: 2,
    name: "HP Pavilion 15",
    price: "Rs. 56,990",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&q=80",
    category: "HP",
  },
  {
    id: 3,
    name: "Lenovo IdeaPad 3",
    price: "Rs. 45,990",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80",
    category: "Lenovo",
  },
  {
    id: 4,
    name: "Apple MacBook Air M2",
    price: "Rs. 1,09,990",
    rating: 4.8,
    badge: "Top Rated",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80",
    category: "Apple",
  },
];

function StarRating({ rating }) {
  return (
    <span className="stars">
      {"★".repeat(Math.floor(rating))}
      {"☆".repeat(5 - Math.floor(rating))}
      <span className="rating-num">{rating}</span>
    </span>
  );
}

function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-text">
          <h1>Find Your Perfect <span>Laptop</span></h1>
          <p>Premium laptops from Dell, HP, Lenovo & Apple — all in one place.</p>
          <Link to="/products" className="btn-primary">Shop Now →</Link>
        </div>
        <div className="hero-img">
          <img
            src="https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80"
            alt="Laptop"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <h2>Shop by Brand</h2>
        <div className="category-grid">
          {["Dell", "HP", "Lenovo", "Apple"].map((brand) => (
            <Link key={brand} to={`/products?brand=${brand}`} className="category-card">
              <span className="cat-icon">💻</span>
              <span>{brand}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured">
        <h2>Featured Products</h2>
        <div className="products-grid">
          {featuredProducts.map((p) => (
            <div key={p.id} className="product-card">
              {p.badge && <span className="badge">{p.badge}</span>}
              <img src={p.image} alt={p.name} />
              <div className="card-body">
                <span className="brand-tag">{p.category}</span>
                <h3>{p.name}</h3>
                <StarRating rating={p.rating} />
                <div className="card-footer">
                  <span className="price">{p.price}</span>
                  <Link to={`/products/${p.id}`} className="btn-add">View →</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Link to="/products" className="btn-outline">View All Products</Link>
      </section>

      {/* Why Us */}
      <section className="why-us">
        <h2>Why ShopEase?</h2>
        <div className="why-grid">
          <div className="why-card">
            <span>🚚</span>
            <h4>Free Delivery</h4>
            <p>On orders above Rs. 50,000</p>
          </div>
          <div className="why-card">
            <span>🔒</span>
            <h4>Secure Payments</h4>
            <p>100% safe & encrypted</p>
          </div>
          <div className="why-card">
            <span>↩️</span>
            <h4>Easy Returns</h4>
            <p>7-day hassle-free return policy</p>
          </div>
          <div className="why-card">
            <span>🛡️</span>
            <h4>Warranty</h4>
            <p>Official manufacturer warranty</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
