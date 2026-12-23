import "../styles/Home.css";
import HomeReview from "./HomeReview";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";
import { useSuits, useFilter } from "../context/MyContext";
import React, { useCallback, useMemo, memo } from "react";
import { isVideoMedia } from "../utils/media";
import WishlistButton from "./WishlistButton";

const categoryImageMap = {
  Handwork: "/Handwork.jpg",
  "Machine Work": "/Machinework.jpg",
  "AARI Work": "/AARIwork.jpg",
  All: "/dummy1.jpg",
};

const FALLBACK_BEST_SELLERS = [
  {
    _id: "demo-1",
    name: "Teal Pink Vine Trail",
    category: "Handwork",
    price: 699,
    file: [{ url: "/Handwork.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-2",
    name: "Rose Dahlia Charm",
    category: "Machine Work",
    price: 499,
    file: [{ url: "/Machinework.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-3",
    name: "Mehndi Pearl Blossom",
    category: "Aari Work",
    price: 599,
    file: [{ url: "/AARIwork.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-4",
    name: "Mustard Wildflower Patch",
    category: "Handwork",
    price: 599,
    file: [{ url: "/dummy1.jpg", mediaType: "image" }],
  },
];

const HomeCom = memo(() => {
  const { allSuit } = useSuits();
  const { filterByCategory, filterByPrice } = useFilter();
  const navigate = useNavigate();

  const handleCategoryClick = useCallback(
    (category) => {
      filterByCategory(category);
      navigate(`/shop?category=${encodeURIComponent(category)}`);
    },
    [filterByCategory, navigate],
  );

  const handlePriceClick = useCallback(
    (min, max) => {
      filterByPrice(min, max);
      navigate(max ? `/shop?price=${min}-${max}` : `/shop?price=${min}+`);
    },
    [filterByPrice, navigate],
  );

  const bestSellers = useMemo(() => {
    const fromDb = allSuit
      .filter((suit) => suit.file?.length > 0)
      .slice(0, 4);
    return fromDb.length > 0 ? fromDb : FALLBACK_BEST_SELLERS;
  }, [allSuit]);

  const momentCards = [
    { key: "Handwork", label: "Handwork" },
    { key: "Machine Work", label: "Machine Work" },
    { key: "AARI Work", label: "Aari Work" },
    { key: "All", label: "New Arrivals" },
  ];

  return (
    <div className="home">
      {/* HERO — dots removed */}
      <section className="hero-banner">
        <div className="hero-content">
          <p className="hero-eyebrow">DISCOVER OUR</p>
          <h1 className="hero-title">
            PREMIUM
            <br />
            <span>COLLECTION</span>
          </h1>
          <p className="hero-subtitle">
            Exquisite hand-embroidered ethnic suits, sarees &amp; luxury Punjabi
            couture crafted for every celebration.
          </p>
          <button
            type="button"
            className="btn-navy hero-cta"
            onClick={() => handleCategoryClick("All")}
          >
            SHOP NOW
          </button>
        </div>

        <div className="hero-visual">
          <div className="hero-model-card hero-model-1">
            <img src="/Handwork.jpg" alt="Handwork Suit" />
          </div>
          <div className="hero-model-card hero-model-2">
            <img src="/Machinework.jpg" alt="Machine Work Suit" />
          </div>
        </div>
      </section>

      {/* DRESS THE MOMENT */}
      <section className="home-section dress-moment">
        <h2 className="section-title">Dress the Moment</h2>
        <p className="section-subtitle">
          Curated handcrafted treasures for life's celebrated occasions.
        </p>

        <div className="moment-grid">
          {momentCards.map((item) => (
            <div
              key={item.key}
              className="moment-card"
              onClick={() => handleCategoryClick(item.key)}
              role="button"
              tabIndex={0}
            >
              <img
                src={categoryImageMap[item.key] || "/dummy1.jpg"}
                alt={item.label}
                loading="lazy"
              />
              <span className="moment-label">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="home-section best-sellers">
        <h2 className="section-title">Best Sellers</h2>
        <p className="section-subtitle">
          Our most cherished handcrafted designs, woven with heritage and precision.
        </p>

        <div className="home-best-grid">
          {bestSellers.map((suit) => {
            const firstFile = suit.file?.[0];
            const video = isVideoMedia(firstFile);
            const goTo = () =>
              navigate(
                suit._id.startsWith("demo") ? "/shop" : `/suit/${suit._id}`,
              );

            return (
              <div
                key={suit._id}
                className="home-product-card"
                onClick={goTo}
              >
                <div className="home-product-img-wrap">
                  {video ? (
                    <video
                      src={firstFile?.url}
                      muted
                      loop
                      playsInline
                      autoPlay
                      preload="metadata"
                      className="home-product-media"
                    />
                  ) : (
                    <img
                      src={firstFile?.url || "/dummy1.jpg"}
                      alt={suit.name}
                      className="home-product-media"
                      loading="lazy"
                    />
                  )}

                  <WishlistButton
                    suit={suit}
                    size="small"
                    className="home-wishlist-icon"
                  />
                </div>

                <div className="home-product-body">
                  <div className="home-product-top-row">
                    <div>
                      <h3 className="home-product-name">{suit.name}</h3>
                      <p className="home-product-cat">{suit.category}</p>
                    </div>
                    <WishlistButton
                      suit={suit}
                      size="small"
                      className="mobile-only-wish"
                    />
                  </div>

                  <div className="home-product-stars">★★★★★</div>

                  <div className="home-product-footer">
                    <span className="home-product-price">
                      Rs. {Number(suit.price).toLocaleString()}.00
                    </span>
                    <button
                      type="button"
                      className="home-add-pill"
                      onClick={(e) => {
                        e.stopPropagation();
                        goTo();
                      }}
                    >
                      <ShoppingBagIcon style={{ fontSize: 14 }} /> Add
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="center-btn-row">
          <button
            type="button"
            className="btn-outline-gold"
            onClick={() => handleCategoryClick("All")}
          >
            View All Best Sellers{" "}
            <ArrowForwardIcon style={{ fontSize: 16 }} />
          </button>
        </div>
      </section>

      {/* PROMO BANNERS */}
      <section className="home-section promo-section">
        <div className="promo-stack">
          <div
            className="promo-banner-card"
            style={{ backgroundImage: "url('/Handwork.jpg')" }}
          >
            <div className="promo-overlay">
              <h3>Designs - ₹400 To ₹800</h3>
              <p>Elevate your style with our mid-range Design collection.</p>
              <button
                type="button"
                className="btn-gold small"
                onClick={() => handlePriceClick(400, 800)}
              >
                Explore
              </button>
            </div>
          </div>

          <div
            className="promo-banner-card"
            style={{ backgroundImage: "url('/Machinework.jpg')" }}
          >
            <div className="promo-overlay">
              <h3>Designs - Upto ₹500</h3>
              <p>Discover affordable elegance with our Design collection.</p>
              <button
                type="button"
                className="btn-gold small"
                onClick={() => handlePriceClick(500, null)}
              >
                Explore
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* INSIDE RAVNEET */}
      <section className="home-section inside-ravneet-wrap">
        <div className="inside-ravneet-banner">
          <span className="inside-hand">✋</span>
          <h2>
            Step into Our World of Handpicked Weaves, Curated Colors, and
            Everyday Elegance.
          </h2>
          <button
            type="button"
            className="btn-gold"
            onClick={() => handleCategoryClick("All")}
          >
            Shop All
          </button>
        </div>
      </section>

      <HomeReview />
    </div>
  );
});

export default HomeCom;