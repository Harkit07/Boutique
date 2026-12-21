import React, { useState } from "react";
import "../styles/Footer.css";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import { Link } from "react-router-dom";

const Footer = ({ compact = false }) => {
  const [email, setEmail] = useState("");
  const [currentYear] = useState(() => new Date().getFullYear());

  const handleSubscribe = (e) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <footer className={`custom-footer ${compact ? "footer-compact" : ""}`}>
      <div className="footer-inner">
        <div className="footer-brand-col">
          <div className="footer-logo-row">
            <img src="/logo.jpg" alt="Ravneet Boutique" className="footer-emblem" />
            <div>
              <span className="footer-brand-title">RAVNEET</span>
              <span className="footer-brand-sub">BOUTIQUE</span>
            </div>
          </div>
          <p className="footer-address">
            Ravneet Boutique Pvt. Ltd.
            <br />
            Ward no. 3, Hansliya, Pilibangan,
            <br />
            Hanumangarh, Rajasthan 335803
          </p>
          <div className="footer-socials">
            <a
              href="https://www.facebook.com/khush.sran.7374"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FacebookIcon fontSize="small" />
            </a>
            <a
              href="https://www.instagram.com/ravneet_boutique9783"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon fontSize="small" />
            </a>
          </div>
        </div>

        <div className="footer-links-grid">
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/shop?category=All">Collections</Link></li>
              <li><Link to="/about">Careers</Link></li>
              <li><Link to="/policy">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Policies</h4>
            <ul>
              <li><Link to="/policy">Privacy Policy</Link></li>
              <li><Link to="/termandconditions">Terms &amp; Conditions</Link></li>
              <li><Link to="/returnpolicy">Return &amp; Refund Policy</Link></li>
              <li><Link to="/policy">Shipping &amp; Delivery</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Customer Support</h4>
            <ul>
              <li><Link to="/policy">FAQs</Link></li>
              <li><Link to="/policy">Custom Orders</Link></li>
              <li><Link to="/policy">Support Center</Link></li>
            </ul>
          </div>

          <div className="footer-col newsletter-col">
            <h4>Subscribe to our Newsletter</h4>
            <p>Sign up to our newsletter for exclusive updates and new arrivals.</p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      {compact && (
        <div className="footer-mobile-strip">
          <p>
            Ravneet Boutique Pvt. Ltd. · Ward no. 3, Hansliya, Pilibangan,
            Hanumangarh
          </p>
          <p>© {currentYear} Ravneet Boutique. All rights reserved.</p>
        </div>
      )}

      <div className="footer-bottom">
        <span>
          © {currentYear} Ravneet Boutique. All rights reserved. Crafted with Tradition.
        </span>
        <button
          type="button"
          className="footer-star-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          ✦
        </button>
      </div>
    </footer>
  );
};

export default Footer;
