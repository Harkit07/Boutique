import "../styles/SuitView.css";
import HeaderCom from "../components/HeaderCom";
import BottomNav from "../components/BottomNav";
import Footer from "../components/Footer";
import { useAuth } from "../context/MyContext";
import React, { useCallback, useEffect, useState, memo } from "react";
import SuitImgCom from "../components/SuitImgCom";
import WishlistButton from "../components/WishlistButton";
import DeleteIcon from "@mui/icons-material/Delete";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Link, useNavigate, useParams } from "react-router-dom";
import ReviewForm from "../components/ReviewForm";
import axios from "axios";
import { toast } from "react-toastify";
import Skeleton from "@mui/material/Skeleton";

const SuitView = memo(() => {
  const { id } = useParams();
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [suit, setSuit] = useState(null);
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [openAccordion, setOpenAccordion] = useState("fabric");

  const fetchSuitDetails = useCallback(
    async (abortSignal) => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/suits/${id}?cb=${Math.random()}`,
          { signal: abortSignal },
        );
        if (response.status === 200) {
          setSuit(response.data.suit);
          setLoading(false);
        }
      } catch (error) {
        if (!axios.isCancel(error)) {
          setLoading(false);
        }
      }
    },
    [id],
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchSuitDetails(controller.signal);
    return () => controller.abort();
  }, [fetchSuitDetails]);

  const addToCart = useCallback(async () => {
    if (!token) {
      toast.error("Please login first!");
      navigate("/login");
      return;
    }
    if (!suit) return;
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/cart/items/${suit._id}`,
        null,
        { headers: { Authorization: `Bearer ${token}` } },
      );
      if (response.status === 200) {
        toast.success("Added to cart!");
        navigate("/cart");
      }
    } catch {
      toast.error("Failed to add item");
    }
  }, [token, suit, navigate]);

  const deleteSuit = useCallback(async () => {
    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_BASE_URL}/suits/${suit._id}`,
        { headers: { Authorization: `Bearer ${token}` } },
      );
      if (response.status === 200) {
        toast.success("Suit deleted!");
        navigate("/shop");
      }
    } catch {
      toast.error("Failed to delete suit");
    }
  }, [suit, token, navigate]);

  const deleteReview = useCallback(
    async (reviewId) => {
      if (!token || !suit) return;
      try {
        const response = await axios.delete(
          `${import.meta.env.VITE_BASE_URL}/suits/${suit._id}/reviews/${reviewId}`,
          { headers: { Authorization: `Bearer ${token}` } },
        );
        if (response.status === 200) {
          toast.success("Review deleted!");
          fetchSuitDetails();
        }
      } catch {
        toast.error("Failed to delete review");
      }
    },
    [token, suit, fetchSuitDetails],
  );

  if (loading) {
    return (
      <>
        <HeaderCom />
        <div className="main pdp-page">
          <div className="container-max">
            <Skeleton variant="rectangular" height={420} />
          </div>
        </div>
      </>
    );
  }

  if (!suit) {
    return (
      <>
        <HeaderCom />
        <div className="main pdp-page">
          <div className="container-max" style={{ padding: "60px 20px", textAlign: "center" }}>
            <h2>Product not found</h2>
            <Link to="/shop" className="btn-navy" style={{ marginTop: 16 }}>
              Back to Shop
            </Link>
          </div>
        </div>
      </>
    );
  }

  const reviews = suit.review || [];
  const mrp = Math.round(suit.price * 1.4);
  const discountPercent = 30;

  return (
    <>
      <HeaderCom />
      <div className="main pdp-page">
        <div className="pdp-container">
          <div className="pdp-breadcrumb desktop-only">
            <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> /{" "}
            <span>{suit.category}</span> / <strong>{suit.name}</strong>
          </div>

          <div className="pdp-top-grid">
            <div className="pdp-left-col">
              <SuitImgCom files={suit.file || []} />
            </div>

            <div className="pdp-right-col">
              <div className="pdp-tags-row">
                <span className="pill-tag">{suit.category || "HANDWORK"}</span>
                <span className="pill-tag">SEMI-STITCHED</span>
              </div>

              <div className="pdp-title-row">
                <div>
                  <h1 className="pdp-title">{suit.name}</h1>
                  <p className="pdp-subtitle">
                    Handcrafted Punjabi Suit Material with Resham &amp; Zari
                  </p>
                </div>
                <div className="pdp-rating-summary">
                  <span className="pdp-score">4.9</span>
                  <div>
                    <div className="pdp-stars">★★★★★</div>
                    <span className="pdp-review-count">
                      {reviews.length || 128} Reviews
                    </span>
                  </div>
                </div>
              </div>

              <div className="pdp-price-row">
                <span className="pdp-current-price">
                  Rs. {Number(suit.price).toLocaleString()}.00
                </span>
                <span className="pdp-mrp">Rs. {mrp.toLocaleString()}.00</span>
                <span className="pdp-discount">{discountPercent}% OFF</span>
              </div>
              <p className="pdp-tax-note">Inclusive of all taxes</p>

              <p className="pdp-desc">
                {suit.description ||
                  "A masterpiece of traditional craftsmanship. Premium fabric featuring intricate hand-embroidered floral vine motifs, embellished with delicate zari, aari threads, and pearl highlights."}
              </p>

              {/* SIZE */}
              <div className="pdp-size-header">
                <span>Select Size</span>
                <button type="button" className="pdp-size-guide-link">
                  <EditOutlinedIcon fontSize="small" /> Size Guide
                </button>
              </div>
              <div className="pdp-size-row">
                {["S", "M", "L", "XL"].map((sz) => (
                  <button
                    type="button"
                    key={sz}
                    className={`pdp-size-btn ${selectedSize === sz ? "active" : ""}`}
                    onClick={() => setSelectedSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
                <button
                  type="button"
                  className={`pdp-size-btn custom ${selectedSize === "Custom" ? "active" : ""}`}
                  onClick={() => setSelectedSize("Custom")}
                >
                  + Custom Tailoring (+Rs. 250)
                </button>
              </div>

              {/* QTY + CTA */}
              <div className="pdp-qty-cta-row">
                <div className="pdp-qty-box">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  >
                    −
                  </button>
                  <span>{quantity}</span>
                  <button type="button" onClick={() => setQuantity((q) => q + 1)}>
                    +
                  </button>
                </div>

                <button type="button" className="pdp-add-cart-btn" onClick={addToCart}>
                  ADD TO CART
                </button>
              </div>

              <WishlistButton
                suit={suit}
                withLabel
                size="medium"
                className="pdp-wishlist-btn"
                stopPropagation={false}
                labelAdd="WISHLIST"
                labelRemove="WISHLISTED"
              />

              {user?.role === "admin" && (
                <button type="button" className="pdp-delete-btn" onClick={deleteSuit}>
                  Delete Product
                </button>
              )}

              {/* ACCORDIONS */}
              <div className="pdp-accordions">
                <div className="pdp-accordion-item">
                  <button
                    type="button"
                    className="pdp-accordion-head"
                    onClick={() =>
                      setOpenAccordion(openAccordion === "fabric" ? "" : "fabric")
                    }
                  >
                    <span>
                      <AutoAwesomeOutlinedIcon fontSize="small" /> Fabric &amp; Handwork Details
                    </span>
                    {openAccordion === "fabric" ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                  </button>
                  {openAccordion === "fabric" && (
                    <p className="pdp-accordion-body">
                      Pure georgette silk, hand-embroidered pink vines, zari accents,
                      includes unstitched shirt, matching dupatta, and bottom fabric.
                    </p>
                  )}
                </div>

                <div className="pdp-accordion-item">
                  <button
                    type="button"
                    className="pdp-accordion-head"
                    onClick={() =>
                      setOpenAccordion(openAccordion === "care" ? "" : "care")
                    }
                  >
                    <span>
                      <VerifiedOutlinedIcon fontSize="small" /> Care Guide
                    </span>
                    {openAccordion === "care" ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                  </button>
                  {openAccordion === "care" && (
                    <p className="pdp-accordion-body">
                      Dry Clean Only. Store in a muslin cloth to preserve zari shine.
                    </p>
                  )}
                </div>

                <div className="pdp-accordion-item">
                  <button
                    type="button"
                    className="pdp-accordion-head"
                    onClick={() =>
                      setOpenAccordion(openAccordion === "shipping" ? "" : "shipping")
                    }
                  >
                    <span>
                      <LocalShippingOutlinedIcon fontSize="small" /> Shipping &amp; Easy 7-Day Returns
                    </span>
                    {openAccordion === "shipping" ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                  </button>
                  {openAccordion === "shipping" && (
                    <p className="pdp-accordion-body">
                      Complimentary shipping across India. Dispatched within 1–3 business
                      days with 7-day easy returns.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* REVIEWS SECTION */}
          <section className="pdp-reviews-section">
            <div className="pdp-reviews-head">
              <div>
                <h2>Customer Reviews</h2>
                <p className="pdp-reviews-sub">
                  ★★★★★ 4.9 out of 5 based on {reviews.length || 128} verified buyers
                </p>
              </div>
              <button
                type="button"
                className="pdp-write-review-link"
                onClick={() => {
                  if (!token) {
                    toast.error("Please login first");
                    navigate("/login");
                  } else {
                    setShowReviewForm((v) => !v);
                  }
                }}
              >
                Write a Review
              </button>
            </div>

            <div className="pdp-reviews-grid">
              <div className="pdp-rating-breakdown-card">
                <div className="rating-big">
                  <span className="gold-star">★</span> 4.9 out of 5
                </div>
                <p>{reviews.length || 128} verified buyers</p>
                {[
                  { star: 5, count: 59, pct: 80 },
                  { star: 4, count: 16, pct: 45 },
                  { star: 3, count: 8, pct: 22 },
                  { star: 2, count: 2, pct: 10 },
                ].map((row) => (
                  <div className="breakdown-row" key={row.star}>
                    <span>{row.star} ★</span>
                    <div className="breakdown-bar">
                      <div style={{ width: `${row.pct}%` }} />
                    </div>
                    <span>{row.count}</span>
                  </div>
                ))}
              </div>

              <div className="pdp-review-cards-col">
                {reviews.length > 0 ? (
                  reviews.map((rev) => (
                    <div className="pdp-review-item-card" key={rev._id}>
                      <div className="pdp-review-top">
                        <span className="pdp-stars">{"★".repeat(rev.rating)}</span>
                        {((user && rev.author?._id === user._id) ||
                          user?.role === "admin") && (
                          <button
                            type="button"
                            className="pdp-del-review-btn"
                            onClick={() => deleteReview(rev._id)}
                          >
                            <DeleteIcon fontSize="small" />
                          </button>
                        )}
                      </div>
                      <p className="pdp-review-body">{rev.about}</p>
                      <span className="pdp-review-author">
                        — {rev.author?.fullname?.firstname}{" "}
                        {rev.author?.fullname?.lastname}
                      </span>
                    </div>
                  ))
                ) : (
                  <>
                    <div className="pdp-review-item-card">
                      <div className="pdp-stars">★★★★★</div>
                      <p className="pdp-review-body">
                        Breathtaking embroidery and fabric quality. The teal color is
                        exactly as shown!
                      </p>
                      <span className="pdp-review-author">— Preeti S., Amritsar</span>
                    </div>
                    <div className="pdp-review-item-card">
                      <div className="pdp-stars">★★★★★</div>
                      <p className="pdp-review-body">
                        Incredible handwork. Got so many compliments at a family event.
                      </p>
                      <span className="pdp-review-author">— Jasmeet K., Delhi</span>
                    </div>
                  </>
                )}
              </div>

              {showReviewForm && (
                <ReviewForm suit={suit} fetchSuitDetails={fetchSuitDetails} />
              )}
            </div>
          </section>
        </div>

        {/* Mobile Sticky Bottom CTA */}
        <div className="pdp-mobile-sticky-bar">
          <WishlistButton
            suit={suit}
            size="large"
            className="pdp-sticky-wish"
            stopPropagation={false}
          />
          <button type="button" className="pdp-sticky-add" onClick={addToCart}>
            ADD TO CART • Rs. {Number(suit.price).toLocaleString()}.00{" "}
            <ArrowForwardIcon fontSize="small" />
          </button>
        </div>
      </div>
      <Footer compact />
      <BottomNav activeTab="shop" />
    </>
  );
});

export default SuitView;
