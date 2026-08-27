import { Link } from "react-router-dom";
import "./notfound.css";

function NotFound() {
  return (
    <div className="notfound">
      <div className="notfound-code">404</div>
      <h2>Page Not Found</h2>
      <p>Oops! The page you are looking for does not exist or has been moved.</p>
      <Link to="/" className="btn-home">← Back to Home</Link>
    </div>
  );
}

export default NotFound;
