import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "../styles/header.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const currentProgress = window.scrollY;
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollHeight > 0) {
        setScrollProgress((currentProgress / scrollHeight) * 100);
      } else {
        setScrollProgress(0);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`header-premium ${scrolled ? "scrolled" : ""}`}>
      <div className="header-shell">
        <div className="nav-container-premium">
          <Link to="/" className="logo-main-premium">
            <span className="logo-mark">BZ</span>
            <span className="logo-text">
              Event<span>Services</span>
            </span>
          </Link>

          <nav className={`nav-links-premium ${menuOpen ? "active" : ""}`}>
            <Link
              to="/"
              className={`nav-link-premium ${isActive("/") ? "active" : ""}`}
            >
              Accueil
            </Link>

            <Link
              to="/about"
              className={`nav-link-premium ${isActive("/about") ? "active" : ""}`}
            >
              À propos
            </Link>

            <Link
              to="/services"
              className={`nav-link-premium ${isActive("/services") ? "active" : ""}`}
            >
              Services
            </Link>

            <Link
              to="/realisation"
              className={`nav-link-premium ${isActive("/realisation") ? "active" : ""}`}
            >
              Réalisations
            </Link>

            <Link to="/contact" className="contact-btn-premium">
              Contact
            </Link>
          </nav>

          <button
            type="button"
            className={`hamburger-premium ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Ouvrir le menu"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <div
        className="scroll-progress-premium"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      ></div>
    </header>
  );
}