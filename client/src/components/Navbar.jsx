import { Menu, MessageSquareText } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar({ onMenu }) {
  return (
    <header className="public-navbar">
      <Link className="brand" to="/">
        <span className="brand-mark"><MessageSquareText size={20} /></span>
        <span>quickfix</span>
      </Link>
      {onMenu && (
        <button className="mobile-menu-button" type="button" onClick={onMenu} aria-label="Open navigation">
          <Menu size={22} />
        </button>
      )}
      <nav className="public-nav" aria-label="Primary navigation">
        <a href="#features">Features</a>
        <a href="#how-it-works">How it works</a>
        <a href="#benefits">Benefits</a>
        <a href="#contact">Contact</a>
      </nav>
      <NavLink className="button button-primary navbar-button" to="/dashboard">Get Started</NavLink>
    </header>
  );
}
