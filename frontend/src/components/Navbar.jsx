import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo">
          💻 Laptop<span>Pro</span>
        </Link>

        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/components">Components</Link>
          <Link to="/build">Build Laptop</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>

        <div className="navbar-actions">
          <Link to="/login" className="login-btn">
            Login
          </Link>

          <Link to="/register" className="register-btn">
            Register
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;