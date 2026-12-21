import React, { useState, useRef, useEffect, memo } from "react";
import "../styles/WishlistButton.css";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { toast } from "react-toastify";
import { useWishlist } from "../context/MyContext";

const PARTICLES = [0, 1, 2, 3, 4, 5];

const WishlistButton = memo(
  ({
    suit,
    className = "",
    size = "medium", // "small" | "medium" | "large"
    withLabel = false,
    labelAdd = "WISHLIST",
    labelRemove = "WISHLISTED",
    stopPropagation = true,
    onToggle,
  }) => {
    const { isWishlisted, toggleWishlist } = useWishlist();
    const active = isWishlisted(suit?._id);

    // "add" | "remove" | null
    const [animState, setAnimState] = useState(null);
    const timerRef = useRef(null);

    useEffect(() => {
      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    }, []);

    const handleClick = (e) => {
      if (stopPropagation) {
        e.stopPropagation();
      }
      e.preventDefault();

      if (!suit?._id) return;

      const willAdd = !active;
      toggleWishlist(suit);
      setAnimState(willAdd ? "add" : "remove");

      if (willAdd) {
        toast.success(`"${suit.name || "Suit"}" added to Wishlist!`, {
          icon: "❤️",
        });
      } else {
        toast.info(`Removed from Wishlist`, {
          icon: "🤍",
        });
      }

      if (onToggle) onToggle(willAdd);

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setAnimState(null);
      }, 680);
    };

    return (
      <button
        type="button"
        className={`wb-btn wb-size-${size} ${active ? "wb-active" : ""} ${
          withLabel ? "wb-with-label" : ""
        } ${
          animState === "add"
            ? "wb-anim-add"
            : animState === "remove"
            ? "wb-anim-remove"
            : ""
        } ${className}`}
        onClick={handleClick}
        aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={active}
      >
        <span className="wb-icon-wrap">
          {/* Expanding ring pulse */}
          {animState && <span className="wb-ring" aria-hidden="true" />}

          {/* Particle burst (add) or collapse puff (remove) */}
          {animState === "add" &&
            PARTICLES.map((i) => (
              <span
                key={i}
                className={`wb-particle wb-particle-add wb-p-${i}`}
                aria-hidden="true"
              />
            ))}

          {animState === "remove" && (
            <span className="wb-remove-puff" aria-hidden="true">
              −1
            </span>
          )}

          <span className="wb-heart">
            {active ? (
              <FavoriteIcon fontSize="inherit" />
            ) : (
              <FavoriteBorderIcon fontSize="inherit" />
            )}
          </span>
        </span>

        {withLabel && (
          <span className="wb-label">{active ? labelRemove : labelAdd}</span>
        )}
      </button>
    );
  },
);

export default WishlistButton;
