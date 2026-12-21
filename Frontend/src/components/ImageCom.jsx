import React, { useState, useMemo, useEffect, useRef, memo } from "react";
import "../styles/ImageCom.css";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import AddIcon from "@mui/icons-material/Add";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useFilter } from "../context/MyContext";
import { useNavigate } from "react-router-dom";
import { isVideoMedia, getMediaPoster } from "../utils/media";
import WishlistButton from "./WishlistButton";

const DESKTOP_PAGE_SIZE = 12;
const MOBILE_PAGE_SIZE = 8;

const FALLBACK_PRODUCTS = [
  {
    _id: "demo-1",
    name: "Teal Pink Vine Trail",
    category: "Handwork | Semi-Stitched",
    price: 699,
    file: [{ url: "/Handwork.jpg", mediaType: "image" }],
    badge: "BEST SELLER",
  },
  {
    _id: "demo-2",
    name: "Rose Dahlia Charm",
    category: "Machine Work | Suit Material",
    price: 499,
    file: [{ url: "/Machinework.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-3",
    name: "Mehndi Pearl Blossom",
    category: "Handwork | Aari Detail",
    price: 599,
    file: [{ url: "/AARIwork.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-4",
    name: "Mustard Wildflower Patch",
    category: "Handwork | Silk Blend",
    price: 599,
    file: [{ url: "/dummy1.jpg", mediaType: "image" }],
    badge: "NEW",
  },
  {
    _id: "demo-5",
    name: "Mint Garden Vine",
    category: "Handwork | Pure Cotton",
    price: 699,
    file: [{ url: "/dummy1.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-6",
    name: "Blush Pink Stripe Garden",
    category: "Aari Work | Organza",
    price: 399,
    file: [{ url: "/Handwork.jpg", mediaType: "image" }],
    badge: "BEST SELLER",
  },
  {
    _id: "demo-7",
    name: "Teal Zari Floral",
    category: "Machine Work | Chanderi",
    price: 399,
    file: [{ url: "/Machinework.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-8",
    name: "Copper Iris Bloom",
    category: "Handwork | Unstitched",
    price: 389,
    file: [{ url: "/AARIwork.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-9",
    name: "Golden Vine Trail",
    category: "Handwork | Luxury Silk",
    price: 999,
    file: [{ url: "/Handwork.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-10",
    name: "Lavender Rose Scallop",
    category: "Machine Work",
    price: 389,
    file: [{ url: "/dummy1.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-11",
    name: "Blush Petal Garland",
    category: "Machine Work",
    price: 789,
    file: [{ url: "/Machinework.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-12",
    name: "Olive Bloom Rickrack",
    category: "Handwork",
    price: 489,
    file: [{ url: "/AARIwork.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-13",
    name: "Mor Pankh Maha",
    category: "Handwork",
    price: 1299,
    file: [{ url: "/Handwork.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-14",
    name: "Lilac Crown",
    category: "Handwork",
    price: 699,
    file: [{ url: "/AARIwork.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-15",
    name: "Rosewood Pearl Suit",
    category: "Aari Work",
    price: 749,
    file: [{ url: "/Machinework.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-16",
    name: "Royal Sapphire Zari",
    category: "Handwork",
    price: 849,
    file: [{ url: "/dummy1.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-17",
    name: "Ivory Thread Blossom",
    category: "Machine Work",
    price: 549,
    file: [{ url: "/Handwork.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-18",
    name: "Emerald Heritage Set",
    category: "Handwork",
    price: 899,
    file: [{ url: "/AARIwork.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-19",
    name: "Saffron Mirror Work",
    category: "Aari Work",
    price: 649,
    file: [{ url: "/Machinework.jpg", mediaType: "image" }],
  },
];

const LazyVideo = memo(({ src, poster, className = "collection-card-media" }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      className={className}
      muted
      loop
      playsInline
      autoPlay
      preload="metadata"
    />
  );
});

const ProductCard = memo(({ suit, index }) => {
  const navigate = useNavigate();
  const isDemo = suit._id?.startsWith("demo");
  const firstFile = suit.file?.[0];
  const video = isVideoMedia(firstFile);
  const imgFallback = "/dummy1.jpg";

  return (
    <div
      className="collection-card"
      onClick={() => navigate(isDemo ? "/shop" : `/suit/${suit._id}`)}
    >
      <div className="collection-card-img-wrap">
        {video ? (
          <LazyVideo
            src={firstFile?.url}
            poster={getMediaPoster(firstFile)}
            className="collection-card-media"
          />
        ) : (
          <img
            src={firstFile?.url || imgFallback}
            alt={suit.name}
            className="collection-card-media"
            loading="lazy"
          />
        )}

        {(suit.badge || index === 0) && (
          <span className="collection-badge">{suit.badge || "BEST SELLER"}</span>
        )}
        {index === 4 && !suit.badge && (
          <span className="collection-badge new">NEW</span>
        )}

        <WishlistButton
          suit={suit}
          size="small"
          className="collection-wish-btn"
        />
      </div>

      <div className="collection-card-info">
        <h3 className="collection-card-title">{suit.name}</h3>
        <p className="collection-card-cat">{suit.category}</p>
        <p className="collection-card-price">
          Rs. {Number(suit.price).toLocaleString()}.00
        </p>
        <div className="collection-card-stars">★★★★★</div>

        <div className="collection-card-actions">
          <button
            type="button"
            className="collection-add-bag-btn"
            onClick={(e) => {
              e.stopPropagation();
              navigate(isDemo ? "/shop" : `/suit/${suit._id}`);
            }}
          >
            <ShoppingBagIcon style={{ fontSize: 14 }} /> Add to Bag
          </button>
          <button
            type="button"
            className="collection-plus-btn"
            onClick={(e) => {
              e.stopPropagation();
              navigate(isDemo ? "/shop" : `/suit/${suit._id}`);
            }}
            aria-label="Quick view"
          >
            <AddIcon fontSize="small" />
          </button>
        </div>
      </div>
    </div>
  );
});

function getPageNumbers(totalPages, currentPage) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, 4, "...", totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [
      1,
      "...",
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages,
  ];
}

const ImageCom = memo(() => {
  const navigate = useNavigate();
  const {
    filteredSuits,
    activeCategory,
    sortType,
    searchQuery,
    isFiltering,
    clearFilters,
    totalSuits,
  } = useFilter();

  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false,
  );
  const [page, setPage] = useState(1);
  const gridTopRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const handleChange = (e) => {
      setIsMobile(e.matches);
      setPage(1);
    };

    setIsMobile(mq.matches);
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    setPage(1);
  }, [activeCategory, sortType, searchQuery]);

  const products = useMemo(() => {
    if (filteredSuits.length > 0) return filteredSuits;
    if (totalSuits === 0 && !isFiltering) return FALLBACK_PRODUCTS;
    return [];
  }, [filteredSuits, totalSuits, isFiltering]);

  const pageSize = isMobile ? MOBILE_PAGE_SIZE : DESKTOP_PAGE_SIZE;
  const totalItems = products.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(page, totalPages);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const startIndex = (safePage - 1) * pageSize;
  const paginatedProducts = useMemo(
    () => products.slice(startIndex, startIndex + pageSize),
    [products, startIndex, pageSize],
  );

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages || newPage === safePage) return;
    setPage(newPage);
    gridTopRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const pageNumbers = getPageNumbers(totalPages, safePage);

  if (products.length === 0) {
    return (
      <section className="collection-grid-section" ref={gridTopRef}>
        <div className="collection-empty-state">
          <h2>No Suits Found</h2>
          <p>
            {searchQuery
              ? `We couldn't find any suits matching "${searchQuery}"${
                  activeCategory !== "All" ? ` in ${activeCategory}` : ""
                }.`
              : "No suits match your current filters."}
          </p>
          <button
            type="button"
            className="btn-navy"
            onClick={() => {
              clearFilters();
              navigate("/shop", { replace: true });
            }}
          >
            Clear Search &amp; Filters
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="collection-grid-section" ref={gridTopRef}>
      <div className="collection-grid">
        {paginatedProducts.map((suit, idx) => (
          <ProductCard
            key={suit._id || `item-${startIndex + idx}`}
            suit={suit}
            index={startIndex + idx}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="collection-pagination">
          <button
            type="button"
            className="page-prev-btn"
            onClick={() => handlePageChange(safePage - 1)}
            disabled={safePage === 1}
            aria-label="Previous page"
          >
            <ArrowBackIcon fontSize="small" /> Prev
          </button>

          <div className="page-numbers-row">
            {pageNumbers.map((item, idx) =>
              item === "..." ? (
                <span key={`dots-${idx}`} className="page-dots">
                  ...
                </span>
              ) : (
                <button
                  key={item}
                  type="button"
                  className={`page-num ${safePage === item ? "active" : ""}`}
                  onClick={() => handlePageChange(item)}
                  aria-label={`Go to page ${item}`}
                  aria-current={safePage === item ? "page" : undefined}
                >
                  {item}
                </button>
              ),
            )}
          </div>

          <button
            type="button"
            className="page-next-btn"
            onClick={() => handlePageChange(safePage + 1)}
            disabled={safePage === totalPages}
            aria-label="Next page"
          >
            Next <ArrowForwardIcon fontSize="small" />
          </button>
        </div>
      )}
    </section>
  );
});

export default ImageCom;
