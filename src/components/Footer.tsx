import { Link } from "react-router-dom";
import "./Footer.css";
import { SiFacebook, SiInstagram } from "@icons-pack/react-simple-icons";
import { MailIcon, PhoneIcon } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Left side: brand or name */}
        <div className="footer-brand">
          <h2 className="footer-logo">
            Hyoyeding
            <br />
            Beauty
          </h2>
          <p className="footer-tagline">Calgary's #1 beauty expert</p>
        </div>

        <nav className="footer-nav">
          <h3 className="footer-link-group-title">Site Directory</h3>

          <Link to="/" className="footer-link">
            Home
          </Link>

          <Link to="/services" className="footer-link">
            Services
          </Link>

          <Link to="/booking" className="footer-link">
            Booking
          </Link>

          <Link to="/" className="footer-link">
            Gallery
          </Link>

          <Link to="/" className="footer-link">
            Testimonials
          </Link>
        </nav>

        <nav className="footer-nav">
          <h3 className="footer-link-group-title">Socials & Contact</h3>

          <a
            href="https://www.instagram.com/hyoyeding_makeup_yyc"
            className="footer-link footer-link-with-icon"
          >
            <SiInstagram size={18} />
            <span>@hyoyeding_makeup_yyc</span>
          </a>
          <a
            href="https://www.facebook.com/Hyoyeding/"
            className="footer-link footer-link-with-icon"
          >
            <SiFacebook size={18} />
            <span>@hyoyeding</span>
          </a>
          <a
            href="tel:+17789271793"
            className="footer-link footer-link-with-icon"
          >
            <PhoneIcon size={18} />
            <span>+1 (778) 927-1793</span>
          </a>
          <a
            href="mailto:hyoyeding@gmail.com"
            className="footer-link footer-link-with-icon"
          >
            <MailIcon size={18} />
            <span>hyoyeding@gmail.com</span>
          </a>
        </nav>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} HyoYeDing. All rights reserved.</p>
      </div>
    </footer>
  );
}
