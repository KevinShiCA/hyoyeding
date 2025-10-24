import { useState, useEffect, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 120);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navMarkup = useMemo(() => {
    return (
      <nav className="nav">
        <Link
          to="/services"
          className={`nav-link ${
            location.pathname === "/services" ? "nav-link-selected" : ""
          }`}
        >
          SERVICES
        </Link>

        <Link
          to="/booking"
          className={`nav-link ${
            location.pathname === "/booking" ? "nav-link-selected" : ""
          }`}
        >
          BOOKING
        </Link>

        <Link to="/" className="nav-link nav-link-primary">
          Hyoyeding <br /> Beauty
        </Link>

        <Link to="/" className="nav-link">
          GALLERY
        </Link>

        <Link to="/" className="nav-link">
          TESTIMONIALS
        </Link>
      </nav>
    );
  }, [location.pathname]);

  return (
    <>
      <header className="header">{navMarkup}</header>

      <header className={`header header-scrolled ${scrolled ? "visible" : ""}`}>
        {navMarkup}
      </header>
    </>
  );
}
