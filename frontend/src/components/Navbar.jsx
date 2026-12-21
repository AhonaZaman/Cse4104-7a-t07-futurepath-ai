import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="fp-navbar">
      <Link to="/" className="fp-logo">
        <span className="logo-icon">F</span>
        <span>FuturePath AI</span>
      </Link>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#features">Features</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="nav-buttons">
        <Link to="/login" className="login-btn">
          Login
        </Link>

        <Link to="/register" className="register-btn">
          Get Started
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;