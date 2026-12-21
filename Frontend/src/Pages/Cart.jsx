import React, { useState, useCallback, memo } from "react";
import HeaderCom from "../components/HeaderCom";
import BottomNav from "../components/BottomNav";
import Footer from "../components/Footer";
import { useAuth, useSuits } from "../context/MyContext";
import "../styles/Cart.css";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import ReplayOutlinedIcon from "@mui/icons-material/ReplayOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Skeleton as BoneyardSkeleton } from "boneyard-js/react";
import { useBoneyard } from "../utils/boneyard";
import { isVideoMedia, getMediaPoster } from "../utils/media";
import WishlistButton from "../components/WishlistButton";

const Cart = memo(() => {
  const { user, setUser, loading, token } = useAuth();
  const { allSuit } = useSuits();
  const isBoneyard = useBoneyard();
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  const updateCart = useCallback(
    (data) => {
      const newCart = data.user?.cart ?? data.cart ?? [];
      setUser((prev) => ({ ...prev, cart: newCart }));
    },
    [setUser],
  );

  const incrementItem = useCallback(
    async (suit) => {
      try {
        const res = await axios.post(
          `${import.meta.env.VITE_BASE_URL}/cart/items/${suit._id}`,
          null,
          { headers: { Authorization: `Bearer ${token}` } },
        );
        if (res.status === 200) updateCart(res.data);
      } catch {
        toast.error("Failed to update quantity");
      }
    },
    [token, updateCart],
  );

  const decrementItem = useCallback(
    async (suit) => {
      try {
        const res = await axios.post(
          `${import.meta.env.VITE_BASE_URL}/cart/items/${suit._id}/decrement`,
          {},
          { headers: { Authorization: `Bearer ${token}` } },
        );
        if (res.status === 200) updateCart(res.data);
      } catch {
        toast.error("Failed to update quantity");
      }
    },
    [token, updateCart],
  );

  const removeItem = useCallback(
    async (suit) => {
      try {
        const res = await axios.delete(
          `${import.meta.env.VITE_BASE_URL}/cart/items/${suit._id}`,
          { headers: { Authorization: `Bearer ${token}` } },
        );
        if (res.status === 200) {
          updateCart(res.data);
          toast.success("Removed from cart");
        }
      } catch {
        toast.error("Failed to remove item");
      }
    },
    [token, updateCart],
  );

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "FESTIVE10") {
      setDiscount(0.1);
      toast.success("Coupon FESTIVE10 applied (10% OFF)!");
    } else {
      toast.error("Invalid coupon code. Try FESTIVE10");
    }
  };

  const cartItems = user?.cart ?? [];
  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.suit?.price || 0) * (item.quantity || 1),
    0,
  );
  const discountAmount = Math.round(subtotal * discount);
  const finalTotal = subtotal - discountAmount;

  const recommendations = allSuit
    .filter((s) => !cartItems.some((c) => c.suit?._id === s._id))
    .slice(0, 3);

  return (
    <BoneyardSkeleton name="cart-page" loading={loading || isBoneyard}>
      <>
        <HeaderCom />
        <div className="main cart-page-wrap">
          <div className="cart-breadcrumb desktop-only">
            Home / Shopping Cart
          </div>

          <h1 className="cart-page-title desktop-only">Your Shopping Cart</h1>
          <p className="cart-page-subtitle desktop-only">
            Review your selected items before purchase. Enjoy a seamless shopping experience!
          </p>

          <div className="cart-layout-grid">
            <div className="cart-left-col">
              {cartItems.length === 0 ? (
                <div className="cart-empty-box">
                  <p>Your cart is currently empty.</p>
                  <button
                    type="button"
                    className="btn-navy"
                    onClick={() => navigate("/shop")}
                  >
                    Explore Collection
                  </button>
                </div>
              ) : (
                <div className="cart-items-card">
                  {cartItems.map((item) => {
                    const suit = item.suit;
                    if (!suit) return null;

                    const firstFile = suit.file?.[0];
                    const video = isVideoMedia(firstFile);

                    return (
                      <div className="cart-line-item" key={item._id}>
                        <div
                          className="cart-line-top"
                          onClick={() => navigate(`/suit/${suit._id}`)}
                        >
                          {video ? (
                            <video
                              src={firstFile?.url}
                              poster={getMediaPoster(firstFile)}
                              muted
                              loop
                              playsInline
                              autoPlay
                              preload="metadata"
                              className="cart-line-img"
                            />
                          ) : (
                            <img
                              src={firstFile?.url || "/Handwork.jpg"}
                              alt={suit.name}
                              className="cart-line-img"
                            />
                          )}

                          <div className="cart-line-info">
                            <h3>{suit.name}</h3>
                            <p className="cart-line-meta">
                              Craft: {suit.category} | Semi-Stitched
                            </p>
                            <p className="cart-line-meta">Size: M</p>
                            <p className="cart-line-price">
                              Rs. {Number(suit.price).toLocaleString()}.00
                            </p>
                          </div>

                          <div className="cart-qty-stepper desktop-only">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                decrementItem(suit);
                              }}
                              disabled={item.quantity <= 1}
                            >
                              −
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                incrementItem(suit);
                              }}
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div className="cart-line-actions">
                          <div className="cart-line-actions-left">
                            <button
                              type="button"
                              className="cart-remove-btn"
                              onClick={() => removeItem(suit)}
                            >
                              <DeleteOutlinedIcon fontSize="small" /> Remove
                            </button>
                            <WishlistButton
                              suit={suit}
                              withLabel
                              size="small"
                              className="cart-wishlist-btn desktop-only"
                              labelAdd="Move to Wishlist"
                              labelRemove="Wishlisted"
                            />
                          </div>

                          <div className="cart-qty-stepper mobile-only">
                            <button
                              type="button"
                              onClick={() => decrementItem(suit)}
                              disabled={item.quantity <= 1}
                            >
                              −
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => incrementItem(suit)}
                            >
                              +
                            </button>
                          </div>

                          <WishlistButton
                            suit={suit}
                            withLabel
                            size="small"
                            className="cart-wishlist-btn mobile-only"
                            labelAdd="Move to Wishlist"
                            labelRemove="Wishlisted"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="cart-delivery-banner">
                <LocalShippingOutlinedIcon fontSize="small" />
                <span>
                  Free Express Delivery Across India • Dispatched within 1–3 business days.
                </span>
              </div>

              <div className="cart-coupon-box">
                <input
                  type="text"
                  placeholder="Enter Coupon Code"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                />
                <button type="button" onClick={applyCoupon}>
                  Apply Coupon
                </button>
              </div>
            </div>

            <aside className="cart-summary-card">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal ({cartItems.length} items)</span>
                <strong>Rs. {subtotal.toLocaleString()}.00</strong>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <strong className="free-text">FREE</strong>
              </div>
              <div className="summary-row">
                <span>Estimated GST</span>
                <span>Included</span>
              </div>
              <div className="summary-row">
                <span>Coupon Discount</span>
                <span>
                  {discountAmount > 0 ? `- Rs. ${discountAmount}` : "—"}
                </span>
              </div>

              <div className="summary-total-row">
                <span>Total</span>
                <strong>Rs. {finalTotal.toLocaleString()}.00</strong>
              </div>

              <button
                type="button"
                className="btn-navy cart-checkout-btn"
                onClick={() => {
                  if (cartItems.length === 0) return toast.error("Cart is empty");
                  toast.success("Proceeding to secure checkout...");
                }}
              >
                PROCEED TO CHECKOUT
              </button>

              <div className="cart-payment-badges">
                <span>VISA</span>
                <span>Mastercard</span>
                <span>UPI</span>
                <span>RuPay</span>
              </div>

              <div className="cart-trust-list">
                <p>
                  <VerifiedOutlinedIcon fontSize="small" /> 100% Authentic Handwork
                </p>
                <p>
                  <ReplayOutlinedIcon fontSize="small" /> Easy 7-Day Returns
                </p>
              </div>
            </aside>
          </div>

          {cartItems.length > 0 && (
            <div className="cart-mobile-checkout-sticky">
              <button
                type="button"
                className="btn-navy cart-checkout-btn"
                onClick={() => toast.success("Proceeding to secure checkout...")}
              >
                PROCEED TO CHECKOUT • Rs. {finalTotal.toLocaleString()}.00
              </button>
              <div className="cart-payment-badges">
                <span>VISA</span>
                <span>Mastercard</span>
                <span>UPI</span>
                <span>RuPay</span>
              </div>
              <p className="cart-sticky-secure">
                <LockOutlinedIcon style={{ fontSize: 13 }} /> 100% Secure Checkout •
                Authentic Handwork
              </p>
            </div>
          )}

          <section className="cart-recommendations">
            <h3>You May Also Like</h3>
            <div className="cart-rec-grid">
              {(recommendations.length > 0
                ? recommendations
                : [
                    {
                      _id: "demo-2",
                      name: "Rose Dahlia Charm",
                      price: 499,
                      file: [{ url: "/Machinework.jpg" }],
                    },
                    {
                      _id: "demo-3",
                      name: "Mehndi Pearl Blossom",
                      price: 599,
                      file: [{ url: "/AARIwork.jpg" }],
                    },
                    {
                      _id: "demo-5",
                      name: "Mint Garden Vine",
                      price: 699,
                      file: [{ url: "/Handwork.jpg" }],
                    },
                  ]
              ).map((item) => {
                const firstFile = item.file?.[0];
                const video = isVideoMedia(firstFile);
                return (
                  <div className="cart-rec-card" key={item._id}>
                    {video ? (
                      <video
                        src={firstFile?.url}
                        poster={getMediaPoster(firstFile)}
                        muted
                        loop
                        playsInline
                        autoPlay
                        preload="metadata"
                        className="cart-rec-thumb"
                        onClick={() =>
                          navigate(
                            item._id.startsWith("demo") ? "/shop" : `/suit/${item._id}`,
                          )
                        }
                      />
                    ) : (
                      <img
                        src={firstFile?.url || "/Handwork.jpg"}
                        alt={item.name}
                        className="cart-rec-thumb"
                        onClick={() =>
                          navigate(
                            item._id.startsWith("demo") ? "/shop" : `/suit/${item._id}`,
                          )
                        }
                      />
                    )}
                    <div>
                      <h4>{item.name}</h4>
                      <p>Rs. {Number(item.price).toLocaleString()}.00</p>
                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            item._id.startsWith("demo") ? "/shop" : `/suit/${item._id}`,
                          )
                        }
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
        <Footer compact />
        <BottomNav activeTab="cart" />
      </>
    </BoneyardSkeleton>
  );
});

export default Cart;
