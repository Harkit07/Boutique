import React, { useState, useEffect } from "react";
import "../styles/Header.css";
import MenuIcon from "@mui/icons-material/Menu";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import SearchIcon from "@mui/icons-material/Search";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import CloseIcon from "@mui/icons-material/Close";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import { Link, useLocation, useNavigate } from "react-router-dom";
import MenuCom from "./MenuCom";
import { useAuth, useFilter, useWishlist } from "../context/MyContext";

const HeaderCom = ({ adminMode = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { user } = useAuth();
  const { searchQuery, setSearchQuery } = useFilter();
  const { count: wishlistCount } = useWishlist();
  const location = useLocation();
  const navigate = useNavigate();

  const cartCount = user?.cart?.length ?? 0;
  const path = location.pathname;

  const isAuthPage = ["/login", "/signup", "/resetpass"].includes(path);
  const isSuitPage = path.startsWith("/suit/");
  const isShopPage = path === "/shop";
  const isCartPage = path === "/cart";

  // Keep header input synced with global searchQuery / URL ?q=
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlQ = params.get("q");
    if (urlQ !== null) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSearchTerm(urlQ);
    } else if (isShopPage) {
      setSearchTerm(searchQuery || "");
    }
  }, [location.search, isShopPage, searchQuery]);

  const submitSearch = (e) => {
    e?.preventDefault();
    const trimmed = searchTerm.trim();
    setSearchQuery(trimmed);
    setMobileSearchOpen(false);
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/shop");
    }
  };

  if (adminMode) {
    return (
      <header className="admin-header-wrap">
        <div className="admin-topbar">
          <div className="admin-topbar-inner">
            <div className="admin-brand">
              <img src="/logo.jpg" alt="Logo" className="brand-emblem-sm" />
              <div>
                <span className="admin-brand-title">RAVNEET BOUTIQUE •</span>
                <span className="admin-brand-sub">ADMIN DASHBOARD</span>
              </div>
            </div>

            <form className="admin-search" onSubmit={submitSearch}>
              <SearchIcon fontSize="small" />
              <input
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </form>

            <div className="admin-user-actions">
              <button type="button" className="icon-btn" aria-label="Notifications">
                <NotificationsNoneIcon />
              </button>
              <div className="admin-profile-pill">
                <img src="/logo.jpg" alt="Admin" />
                <span>Admin - {user?.fullname?.firstname || "Khush"} Sran</span>
              </div>
            </div>
          </div>

          <div className="admin-subnav">
            <div className="admin-subnav-inner">
              <nav className="admin-tabs">
                <button type="button">Overview</button>
                <button type="button" className="active">
                  Products &amp; Suits
                </button>
                <button type="button">Orders</button>
                <button type="button">Custom Requests</button>
                <button type="button">Analytics</button>
                <button type="button">Settings</button>
              </nav>
              <Link to="/shop" className="admin-view-shop-btn">
                View Shop
              </Link>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <>
      {!isAuthPage && (
        <div className="announcement-bar">
          Complimentary Shipping Across India | Handcrafted
        </div>
      )}

      <header className={`site-header ${isAuthPage ? "auth-header" : ""}`}>
        {/* Mobile Left */}
        <div className="header-mobile-left">
          {isAuthPage ? (
            <button
              type="button"
              className="icon-btn"
              onClick={() => navigate(-1)}
              aria-label="Back"
            >
              <ArrowBackIosNewIcon fontSize="small" />
            </button>
          ) : isSuitPage ? (
            <Link to="/shop" className="mobile-back-link">
              <KeyboardArrowLeftIcon fontSize="small" />
              <span>Back to Shop</span>
            </Link>
          ) : isShopPage ? (
            <div className="shop-mobile-left">
              <button
                type="button"
                className="icon-btn"
                onClick={() => setIsOpen(true)}
                aria-label="Menu"
              >
                <MenuIcon />
              </button>
              <Link to="/shop" className="mobile-back-link">
                <KeyboardArrowLeftIcon fontSize="small" />
                <span>Shop</span>
              </Link>
            </div>
          ) : isCartPage ? (
            <Link to="/cart" className="mobile-cart-title-link">
              <KeyboardArrowLeftIcon fontSize="small" />
              <div>
                <span className="cart-top-label">Cart</span>
                <span className="cart-top-count">({cartCount} Items)</span>
              </div>
            </Link>
          ) : (
            <div className="default-mobile-left">
              <button
                type="button"
                className="icon-btn"
                onClick={() => setIsOpen(true)}
                aria-label="Menu"
              >
                <MenuIcon />
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileSearchOpen((v) => !v)}
                aria-label="Search"
              >
                <SearchIcon />
              </button>
            </div>
          )}
        </div>

        {/* Desktop Brand */}
        <Link to="/" className="header-brand desktop-only">
          <img src="/logo.jpg" alt="Ravneet Boutique Logo" className="brand-emblem" />
          <div className="brand-text">
            <span className="brand-name">RAVNEET</span>
            <span className="brand-sub">BOUTIQUE</span>
          </div>
        </Link>

        {/* Centered Mobile Brand */}
        <Link to="/" className="header-brand mobile-only">
          <img src="/logo.jpg" alt="Ravneet Boutique Logo" className="brand-emblem" />
          <div className="brand-text">
            <span className="brand-name">RAVNEET</span>
            <span className="brand-sub">BOUTIQUE</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <Link to="/" className={`nav-link ${path === "/" ? "active" : ""}`}>
            Home
          </Link>
          <Link to="/shop" className={`nav-link ${isShopPage ? "active" : ""}`}>
            Shop
          </Link>
          <Link to="/about" className={`nav-link ${path === "/about" ? "active" : ""}`}>
            About Us
          </Link>
          <a
            href="https://ig.me/m/ravneet_boutique9783?text=Hi"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
          >
            Contact
          </a>
        </nav>

        {/* Desktop Right + Mobile Right */}
        <div className="header-actions">
          {!isAuthPage && !isCartPage && (
            <form className="header-search desktop-only" onSubmit={submitSearch}>
              <button type="submit" className="header-search-submit" aria-label="Search">
                <SearchIcon fontSize="small" />
              </button>
              <input
                type="text"
                placeholder="Search suits, handwork..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  type="button"
                  className="header-search-clear"
                  onClick={() => {
                    setSearchTerm("");
                    setSearchQuery("");
                    if (isShopPage) navigate("/shop");
                  }}
                  aria-label="Clear search"
                >
                  <CloseIcon fontSize="small" />
                </button>
              )}
            </form>
          )}

          {isSuitPage && (
            <>
              <Link to="/account" className="icon-btn mobile-only" aria-label="Wishlist">
                <FavoriteBorderIcon />
                {wishlistCount > 0 && (
                  <span className="cart-badge">{wishlistCount}</span>
                )}
              </Link>
              <button
                type="button"
                className="icon-btn mobile-only"
                aria-label="Share"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({ title: document.title, url: window.location.href });
                  }
                }}
              >
                <ShareOutlinedIcon />
              </button>
            </>
          )}

          {!isCartPage && !isAuthPage && (
            <Link
              to={user ? "/account" : "/login"}
              className="icon-btn desktop-only"
              aria-label="Account"
            >
              <PersonOutlinedIcon />
            </Link>
          )}

          {!isSuitPage && !isCartPage && !isAuthPage && (
            <Link to="/shop" className="icon-btn" aria-label="Wishlist">
              <FavoriteBorderIcon />
              {wishlistCount > 0 && (
                <span className="cart-badge">{wishlistCount}</span>
              )}
            </Link>
          )}

          {isCartPage && (
            <>
              <Link to="/shop" className="icon-btn" aria-label="Wishlist">
                <FavoriteBorderIcon />
                {wishlistCount > 0 && (
                  <span className="cart-badge">{wishlistCount}</span>
                )}
              </Link>
              <Link
                to={user ? "/account" : "/login"}
                className="icon-btn"
                aria-label="Account"
              >
                <PersonOutlinedIcon />
              </Link>
            </>
          )}

          {isAuthPage ? (
            <button
              type="button"
              className="icon-btn"
              onClick={() => navigate("/")}
              aria-label="Close"
            >
              <CloseIcon />
            </button>
          ) : (
            <Link to="/cart" className="icon-btn cart-icon-btn" aria-label="Cart">
              <ShoppingBagIcon />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          )}
        </div>
      </header>

      {/* Mobile slide-down search bar */}
      {mobileSearchOpen && !isAuthPage && (
        <form className="mobile-search-dropdown" onSubmit={submitSearch}>
          <div className="mobile-search-inner">
            <SearchIcon fontSize="small" className="mobile-search-icon" />
            <input
              type="text"
              autoFocus
              placeholder="Search suits, handwork, category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                type="button"
                className="mobile-search-clear"
                onClick={() => {
                  setSearchTerm("");
                  setSearchQuery("");
                }}
                aria-label="Clear"
              >
                <CloseIcon fontSize="small" />
              </button>
            )}
            <button type="submit" className="mobile-search-go">
              Search
            </button>
          </div>
        </form>
      )}

      <MenuCom isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
};

export default HeaderCom;
