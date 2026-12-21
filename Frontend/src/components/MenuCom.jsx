import React, { useState, memo } from "react";
import "../styles/MenuCom.css";
import CloseIcon from "@mui/icons-material/Close";
import { Link } from "react-router-dom";
import CategoriesDrawer from "./CategoriesDrawer";

const MenuCom = memo(({ isOpen, setIsOpen }) => {
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
    setIsCategoriesOpen(false);
  };

  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="menu-overlay"
          onClick={closeMenu}
          aria-label="Close menu"
        />
      )}

      <aside className={`mobile-menu-drawer ${isOpen ? "open" : ""}`}>
        <div className="menu-header">
          <span className="menu-brand">RAVNEET BOUTIQUE</span>
          <button
            type="button"
            className="menu-close-btn"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>

        <ul className="menu-links">
          <li><Link to="/" onClick={closeMenu}>Home</Link></li>
          <li><Link to="/shop" onClick={closeMenu}>Shop</Link></li>
          <li>
            <button
              type="button"
              className="menu-cat-trigger"
              onClick={() => setIsCategoriesOpen(true)}
            >
              Categories
            </button>
          </li>
          <li><Link to="/about" onClick={closeMenu}>About Us</Link></li>
          <li><Link to="/policy" onClick={closeMenu}>Store Policies</Link></li>
          <li>
            <a
              href="https://ig.me/m/ravneet_boutique9783?text=Hi"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              Contact
            </a>
          </li>
          <li><Link to="/account" onClick={closeMenu}>My Account</Link></li>
          <li><Link to="/cart" onClick={closeMenu}>Shopping Cart</Link></li>
          <li><Link to="/logout" onClick={closeMenu}>Logout</Link></li>
        </ul>
      </aside>

      <CategoriesDrawer
        isOpen={isOpen}
        isCategoriesOpen={isCategoriesOpen}
        setIsCategoriesOpen={setIsCategoriesOpen}
        setIsOpen={setIsOpen}
      />
    </>
  );
});

export default MenuCom;
