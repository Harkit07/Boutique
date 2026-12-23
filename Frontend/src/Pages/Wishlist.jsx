import React, { useState, memo } from "react";
import HeaderCom from "../components/HeaderCom";
import BottomNav from "../components/BottomNav";
import Footer from "../components/Footer";
import { useAuth, useWishlist } from "../context/MyContext";
import "../styles/Wishlist.css";
import CloseIcon from "@mui/icons-material/Close";
import FavoriteIcon from "@mui/icons-material/Favorite";
import StarIcon from "@mui/icons-material/Star";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Skeleton as BoneyardSkeleton } from "boneyard-js/react";
import { useBoneyard } from "../utils/boneyard";
import { isVideoMedia } from "../utils/media";

const WishlistCard = memo(
  ({ suit, index, onMoveToBag, onRemove, busyId }) => {
    const navigate = useNavigate();
    const firstFile = suit.file?.[0];
    const video = isVideoMedia(firstFile);
    const isBusy = busyId === suit._id;

    // Deterministic mockup metrics if backend doc doesn't include them
    const fallbackRatings = [
      { rating: "4.9", reviews: 128, status: "In Stock" },
      { rating: "4.8", reviews: 94, status: "In Stock" },
      { rating: "4.9", reviews: 76, status: "Low Stock • Only 2 Left" },
      { rating: "4.8", reviews: 112, status: "In Stock" },
    ];
    const meta = fallbackRatings[index % fallbackRatings.length];

    const rating = suit.rating || meta.rating;
    const reviews = suit.reviewsCount || meta.reviews;
    const stockLabel = suit.stockLabel || meta.status;
    const isLowStock = stockLabel.toLowerCase().includes("low");
    const badge = suit.badge || (index === 0 ? "BEST SELLER" : null);

    return (
      <article className="wish-card">
        <div
          className="wish-card-media"
          onClick={() => navigate(`/suit/${suit._id}`)}
        >
          {video ? (
            <video
              src={firstFile?.url}
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
            />
          ) : (
            <img
              src={firstFile?.url || "/Handwork.jpg"}
              alt={suit.name}
              loading="lazy"
            />
          )}

          {badge && <span className="wish-card-badge">{badge}</span>}

          <div className="wish-card-top-actions">
            <button
              type="button"
              className="wish-circle-btn heart-active"
              onClick={(e) => {
                e.stopPropagation();
                onRemove(suit);
              }}
              aria-label="Wishlisted"
            >
              <FavoriteIcon fontSize="small" />
            </button>

            <button
              type="button"
              className="wish-circle-btn remove-btn"
              onClick={(e) => {
                e.stopPropagation();
                onRemove(suit);
              }}
              aria-label={`Remove ${suit.name} from wishlist`}
            >
              <CloseIcon fontSize="small" />
            </button>
          </div>
        </div>

        <div className="wish-card-body">
          <h3
            className="wish-card-title"
            onClick={() => navigate(`/suit/${suit._id}`)}
          >
            {suit.name}
          </h3>
          <p className="wish-card-craft">
            {suit.category || "Handwork | Semi-Stitched"}
          </p>

          {/* Mobile row: price + single star rating */}
          <div className="wish-card-price-row mobile-only">
            <span className="wish-card-price">
              Rs. {Number(suit.price).toLocaleString()}.00
            </span>
            <span className="wish-card-rating mobile-rating">
              ★ {rating} ★
            </span>
          </div>

          {/* Desktop rating row */}
          <div className="wish-card-rating desktop-only">
            <strong>{rating}</strong> <StarIcon className="wish-star" />
            <span>({reviews} reviews)</span>
          </div>

          {/* Desktop price row */}
          <div className="wish-card-price desktop-only">
            Rs. {Number(suit.price).toLocaleString()}.00
          </div>

          <button
            type="button"
            className="btn-navy wish-bag-btn"
            disabled={isBusy}
            onClick={() => onMoveToBag(suit)}
          >
            <ShoppingBagOutlinedIcon style={{ fontSize: 15 }} />
            <span className="desktop-label">
              {isBusy ? "Moving..." : "Move to Bag"}
            </span>
            <span className="mobile-label">
              {isBusy ? "Adding..." : "Add to Bag"}
            </span>
          </button>

          <p
            className={`wish-stock-text ${
              isLowStock ? "low-stock" : "in-stock"
            }`}
          >
            {stockLabel}
          </p>
        </div>
      </article>
    );
  },
);

const Wishlist = memo(() => {
  const { user, setUser, token, loading } = useAuth();
  const { wishlistItems, removeWishlist, count } = useWishlist();
  const isBoneyard = useBoneyard();
  const navigate = useNavigate();
  const [busyId, setBusyId] = useState(null);
  const [addingAll, setAddingAll] = useState(false);

  const addSuitToCartApi = async (suitId) => {
    if (!token) {
      toast.error("Please login first to add items to bag");
      navigate("/login");
      return false;
    }
    const res = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/cart/items/${suitId}`,
      null,
      { headers: { Authorization: `Bearer ${token}` } },
    );
    if (res.status === 200) {
      const newCart = res.data.user?.cart ?? res.data.cart ?? [];
      setUser((prev) => ({ ...prev, cart: newCart }));
      return true;
    }
    return false;
  };

  const handleMoveToBag = async (suit) => {
    if (suit._id?.startsWith("demo-")) {
      toast.info("Sample item added to bag preview");
      return;
    }
    setBusyId(suit._id);
    try {
      const ok = await addSuitToCartApi(suit._id);
      if (ok) {
        removeWishlist(suit._id);
        toast.success(`"${suit.name}" moved to bag!`);
      }
    } catch {
      toast.error("Failed to move item to bag");
    } finally {
      setBusyId(null);
    }
  };

  const handleRemove = (suit) => {
    removeWishlist(suit._id);
    toast.info(`Removed "${suit.name}" from wishlist`, { icon: "🤍" });
  };

  const handleAddAllToBag = async () => {
    if (wishlistItems.length === 0) return;
    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    setAddingAll(true);
    let addedCount = 0;
    const remaining = [];

    for (const suit of wishlistItems) {
      if (suit._id?.startsWith("demo-")) {
        addedCount++;
        continue;
      }
      try {
        const ok = await addSuitToCartApi(suit._id);
        if (ok) {
          addedCount++;
        } else {
          remaining.push(suit);
        }
      } catch {
        remaining.push(suit);
      }
    }

    // Keep only items that failed to move
    remaining.forEach(() => {});
    setAddingAll(false);

    if (addedCount > 0) {
      toast.success(
        `${addedCount} item${addedCount > 1 ? "s" : ""} added to your shopping bag!`,
      );
      // Clear moved items
      wishlistItems.forEach((item) => {
        if (!remaining.some((r) => r._id === item._id)) {
          removeWishlist(item._id);
        }
      });
    }
  };

  return (
    <BoneyardSkeleton name="wishlist-page" loading={loading || isBoneyard}>
      <>
        <HeaderCom />
        <div className="main wishlist-page">
          <div className="wishlist-container">
            <div className="wishlist-breadcrumb">
              Home / <span className="desktop-only">My Account /</span>{" "}
              <span className="mobile-only">Account /</span>{" "}
              <strong>Wishlist</strong>
            </div>

            <div className="wishlist-header">
              <h1 className="wishlist-title desktop-only">
                My Wishlist ({count} items)
              </h1>
              <h1 className="wishlist-title mobile-only">
                My Wishlist ({count})
              </h1>
              <p className="wishlist-subtitle desktop-only">
                Your favorite handcrafted ethnic suits, artisan embroidery, and
                curated ensembles saved for later.
              </p>
              <p className="wishlist-subtitle mobile-only">
                Your saved handcrafted ethnic suits &amp; ensembles.
              </p>
            </div>

            {wishlistItems.length === 0 ? (
              <div className="wishlist-empty-card">
                <div className="wishlist-empty-icon">🤍</div>
                <h2>Your Wishlist is Empty</h2>
                <p>
                  Tap the heart icon on any suit to save your favorite handcrafted
                  designs here for later.
                </p>
                <button
                  type="button"
                  className="btn-navy"
                  onClick={() => navigate("/shop")}
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              <>
                <div className="wishlist-grid">
                  {wishlistItems.map((suit, idx) => (
                    <WishlistCard
                      key={suit._id}
                      suit={suit}
                      index={idx}
                      onMoveToBag={handleMoveToBag}
                      onRemove={handleRemove}
                      busyId={busyId}
                    />
                  ))}
                </div>

                {/* DESKTOP BOTTOM ACTIONS */}
                <div className="wishlist-actions-row desktop-only">
                  <button
                    type="button"
                    className="btn-navy wishlist-add-all-btn"
                    onClick={handleAddAllToBag}
                    disabled={addingAll}
                  >
                    {addingAll ? "Adding..." : "Add All to Bag"}
                  </button>
                  <button
                    type="button"
                    className="wishlist-continue-link"
                    onClick={() => navigate("/shop")}
                  >
                    Continue Shopping
                  </button>
                </div>
              </>
            )}
          </div>

          {/* MOBILE STICKY BOTTOM ACTIONS */}
          {wishlistItems.length > 0 && (
            <div className="wishlist-mobile-sticky">
              <button
                type="button"
                className="btn-navy wishlist-mobile-addall"
                onClick={handleAddAllToBag}
                disabled={addingAll}
              >
                {addingAll ? "Adding All..." : "Add All to Shopping Bag"}
              </button>
              <button
                type="button"
                className="wishlist-mobile-continue"
                onClick={() => navigate("/shop")}
              >
                Continue Browsing
              </button>
            </div>
          )}
        </div>
        <Footer compact />
        <BottomNav activeTab="account" />
      </>
    </BoneyardSkeleton>
  );
});

export default Wishlist;