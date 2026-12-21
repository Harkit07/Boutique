import React from "react";
import "../styles/MenuCom.css";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import { useFilter } from "../context/MyContext";

const CATEGORIES = [
  "All",
  "Handwork",
  "Machine Work",
  "AARI Work",
  "Punjabi Baby Dress",
];

const CategoriesDrawer = ({
  isOpen,
  isCategoriesOpen,
  setIsCategoriesOpen,
  setIsOpen,
}) => {
  const { filterByCategory } = useFilter();
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    setIsCategoriesOpen(false);
    setIsOpen(false);
    filterByCategory(category);
    navigate(`/shop?category=${encodeURIComponent(category)}`);
  };

  return (
    <div className={`categories-drawer ${isOpen && isCategoriesOpen ? "open" : ""}`}>
      <div className="menu-header">
        <button
          type="button"
          className="menu-back-btn"
          onClick={() => setIsCategoriesOpen(false)}
        >
          <KeyboardArrowLeftIcon /> Categories
        </button>
        <button
          type="button"
          className="menu-close-btn"
          onClick={() => setIsOpen(false)}
          aria-label="Close menu"
        >
          <CloseIcon />
        </button>
      </div>

      <ul className="menu-links">
        {CATEGORIES.map((cat) => (
          <li key={cat}>
            <button
              type="button"
              className="menu-cat-btn"
              onClick={() => handleCategoryClick(cat)}
            >
              {cat === "All" ? "All Works" : cat}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoriesDrawer;
