import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useCart } from "../../services/CartContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { cartCount } = useCart();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/signin");
  };

  return (
    <nav className="nav">
      <h1 className="logo">🛍️ Shopping Mall</h1>

      <div className="nav-right">
        {!user ? (
          <>
            <Link to="/signup" className="btn">Create Account</Link>
            <Link to="/signin" className="btn outline">Sign In</Link>
          </>
        ) : (
          <>
            {/* Cart Icon */}
            <span
              className="icon cart-icon"
              onClick={() => navigate("/cart")}
              style={{ cursor: "pointer" }}
            >
              <i className="fa-solid fa-cart-shopping"></i>
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </span>

            {/* logout btn */}
            <button className="btn outline" onClick={logout}>
              Sign Out
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
