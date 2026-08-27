import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import "./productdetail.css";

const allProducts = [
  { id: "1", name: "Dell XPS 13", price: 99990, rating: 4.5, reviews: 284, badge: "Best Seller", brand: "Dell", image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=700&q=80", desc: "The Dell XPS 13 redefines ultrabook performance with its InfinityEdge display and Intel Core i7 processor. Perfect for professionals who need portability without sacrificing power.", specs: { Processor: "Intel Core i7-1360P", RAM: "16 GB LPDDR5", Storage: "512 GB NVMe SSD", Display: "13.4-inch FHD+ InfinityEdge", Battery: "Up to 12 hours", OS: "Windows 11 Home" } },
  { id: "2", name: "Dell Inspiron 15", price: 62990, rating: 4.0, reviews: 156, brand: "Dell", image: "https://images.unsplash.com/photo-1588702547919-26089e690ecc?w=700&q=80", desc: "Reliable everyday laptop with a large 15.6-inch display, perfect for students and home users.", specs: { Processor: "Intel Core i5-1235U", RAM: "8 GB DDR4", Storage: "256 GB SSD", Display: "15.6-inch FHD", Battery: "Up to 8 hours", OS: "Windows 11 Home" } },
  { id: "3", name: "HP Pavilion 15", price: 56990, rating: 4.2, reviews: 198, brand: "HP", image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=700&q=80", desc: "Stylish and capable laptop from HP with AMD Ryzen processor for smooth multitasking.", specs: { Processor: "AMD Ryzen 5 7530U", RAM: "8 GB DDR4", Storage: "512 GB SSD", Display: "15.6-inch FHD IPS", Battery: "Up to 9 hours", OS: "Windows 11 Home" } },
  { id: "4", name: "HP Envy x360", price: 84990, rating: 4.4, reviews: 112, badge: "Popular", brand: "HP", image: "https://images.unsplash.com/photo-1504707748692-419802cf939d?w=700&q=80", desc: "2-in-1 convertible with stunning OLED touch display and all-day battery life.", specs: { Processor: "AMD Ryzen 7 7730U", RAM: "16 GB DDR4", Storage: "512 GB NVMe SSD", Display: "13.3-inch OLED Touch", Battery: "Up to 10 hours", OS: "Windows 11 Home" } },
  { id: "5", name: "Lenovo IdeaPad 3", price: 45990, rating: 4.1, reviews: 321, brand: "Lenovo", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=80", desc: "Great value laptop with impressive battery life, ideal for students on a budget.", specs: { Processor: "Intel Core i3-1215U", RAM: "8 GB DDR4", Storage: "256 GB SSD", Display: "15.6-inch HD", Battery: "Up to 11 hours", OS: "Windows 11 Home" } },
  { id: "6", name: "Lenovo ThinkPad E14", price: 72990, rating: 4.6, reviews: 87, badge: "Top Rated", brand: "Lenovo", image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=700&q=80", desc: "Business-grade ThinkPad with legendary keyboard and MIL-SPEC durability.", specs: { Processor: "Intel Core i5-1335U", RAM: "16 GB DDR4", Storage: "512 GB SSD", Display: "14-inch FHD IPS", Battery: "Up to 10 hours", OS: "Windows 11 Pro" } },
  { id: "7", name: "Apple MacBook Air M2", price: 109990, rating: 4.8, reviews: 543, badge: "Editor Choice", brand: "Apple", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700&q=80", desc: "The ultimate thin & light laptop powered by Apple Silicon M2 chip with incredible battery life.", specs: { Processor: "Apple M2 (8-core CPU)", RAM: "8 GB Unified Memory", Storage: "256 GB SSD", Display: "13.6-inch Liquid Retina", Battery: "Up to 18 hours", OS: "macOS Ventura" } },
  { id: "8", name: "Apple MacBook Pro 14", price: 169990, rating: 4.9, reviews: 204, badge: "Premium", brand: "Apple", image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=700&q=80", desc: "Professional powerhouse with M3 Pro chip and Liquid Retina XDR display for demanding workflows.", specs: { Processor: "Apple M3 Pro (11-core CPU)", RAM: "18 GB Unified Memory", Storage: "512 GB SSD", Display: "14.2-inch Liquid Retina XDR", Battery: "Up to 18 hours", OS: "macOS Sonoma" } },
];

function StarRating({ rating }) {
  return (
    <span className="stars">
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
    </span>
  );
}

function ProductDetail() {
  const { id } = useParams();
  const product = allProducts.find((p) => p.id === id);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="not-found-detail">
        <h2>Product not found 😕</h2>
        <Link to="/products" className="back-link">← Back to Products</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="detail-page">
      <Link to="/products" className="back-link">← Back to Products</Link>
      <div className="detail-container">
        {/* Image */}
        <div className="detail-img-wrap">
          {product.badge && <span className="badge">{product.badge}</span>}
          <img src={product.image} alt={product.name} />
        </div>

        {/* Info */}
        <div className="detail-info">
          <span className="brand-tag">{product.brand}</span>
          <h1>{product.name}</h1>
          <div className="rating-row">
            <StarRating rating={product.rating} />
            <span className="rating-val">{product.rating}</span>
            <span className="reviews">({product.reviews} reviews)</span>
          </div>
          <div className="detail-price">Rs. {product.price.toLocaleString("en-IN")}</div>
          <p className="detail-desc">{product.desc}</p>

          {/* Specs */}
          <div className="specs-box">
            <h3>Specifications</h3>
            <table className="specs-table">
              <tbody>
                {Object.entries(product.specs).map(([key, val]) => (
                  <tr key={key}>
                    <td className="spec-key">{key}</td>
                    <td className="spec-val">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Actions */}
          <div className="detail-actions">
            <button className={`btn-cart ${added ? "added" : ""}`} onClick={handleAddToCart}>
              {added ? "✓ Added to Cart!" : "🛒 Add to Cart"}
            </button>
            <button className="btn-wishlist">♡ Wishlist</button>
          </div>

          <div className="perks">
            <span>🚚 Free Delivery</span>
            <span>↩️ 7-day Return</span>
            <span>🛡️ 1 Year Warranty</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
