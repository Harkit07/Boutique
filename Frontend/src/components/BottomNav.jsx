import React, { memo } from "react";
import "../styles/BottomNav.css";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import HomeIcon from "@mui/icons-material/Home";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import StorefrontIcon from "@mui/icons-material/Storefront";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import GridViewIcon from "@mui/icons-material/GridView";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import PersonIcon from "@mui/icons-material/Person";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/MyContext";

const BottomNav = memo(({ activeTab }) => {
  const { user } = useAuth();
  const location = useLocation();
  const path = location.pathname;
  const search = location.search;

  const cartCount = user?.cart?.length ?? 0;

  const navItems = [
    {
      id: "home",
      label: "Home",
      icon: <HomeOutlinedIcon />,
      activeIcon: <HomeIcon />,
      to: "/",
    },
    {
      id: "shop",
      label: "Shop",
      icon: <StorefrontOutlinedIcon />,
      activeIcon: <StorefrontIcon />,
      to: "/shop",
    },
    {
      id: "categories",
      label: "Categories",
      icon: <GridViewOutlinedIcon />,
      activeIcon: <GridViewIcon />,
      to: "/shop?category=All",
    },
    {
      id: "cart",
      label: "Cart",
      icon: <ShoppingBagOutlinedIcon />,
      activeIcon: <ShoppingBagIcon />,
      badge: cartCount,
      to: "/cart",
    },
    {
      id: "account",
      label: "Account",
      icon: <PersonOutlinedIcon />,
      activeIcon: <PersonIcon />,
      to: user ? "/account" : "/login",
    },
  ];

  const checkActive = (item) => {
    if (activeTab === item.id) return true;
    if (item.id === "home") return path === "/" || path === "/home";
    if (item.id === "shop") return path === "/shop" && !search.includes("category");
    if (item.id === "categories") return path === "/shop" && search.includes("category");
    if (item.id === "cart") return path === "/cart";
    if (item.id === "account") return path === "/account" || path === "/wishlist";
    return false;
  };

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => {
        const active = checkActive(item);
        return (
          <Link
            key={item.id}
            to={item.to}
            className={`bottom-nav-item ${active ? "active" : ""}`}
          >
            <span className="bottom-nav-indicator" />
            <div className="bottom-nav-icon">
              {active ? item.activeIcon : item.icon}
              {item.badge > 0 && <span className="bottom-nav-badge">{item.badge}</span>}
            </div>
            <span className="bottom-nav-label">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
});

export default BottomNav;