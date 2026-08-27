import { Link } from "react-router-dom";
import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <h3>🛍️ ShopEase</h3>
          <p>Your one-stop destination for premium laptops. Best brands, best prices.</p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-links">
          <h4>Brands</h4>
          <Link to="/products?brand=Dell">Dell</Link>
          <Link to="/products?brand=HP">HP</Link>
          <Link to="/products?brand=Lenovo">Lenovo</Link>
          <Link to="/products?brand=Apple">Apple</Link>
        </div>
        <div className="footer-links">
          <h4>Contact</h4>
          <span>📍 Karachi, Pakistan</span>
          <span>📞 +92 300 0000000</span>
          <span>✉️ support@shopease.pk</span>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 ShopEase. All Rights Reserved.</p>
        <p>Built with ❤️ using React + Vite</p>
      </div>
    </footer>
  );
}

export default Footer;
