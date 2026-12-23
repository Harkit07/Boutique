import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

const STORAGE_KEY = "ravneet_wishlist_v1";

const SEED_WISHLIST = [
  {
    _id: "demo-wish-1",
    name: "Teal Pink Vine Trail",
    category: "Handwork | Semi-Stitched",
    price: 699,
    rating: "4.9",
    reviewsCount: 128,
    stockLabel: "In Stock",
    badge: "BEST SELLER",
    file: [{ url: "/Handwork.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-wish-2",
    name: "Rose Dahlia Charm",
    category: "Machine Work | Suit Material",
    price: 499,
    rating: "4.8",
    reviewsCount: 94,
    stockLabel: "In Stock",
    file: [{ url: "/Machinework.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-wish-3",
    name: "Mehndi Pearl Blossom",
    category: "Handwork | Aari Detail",
    price: 599,
    rating: "4.9",
    reviewsCount: 76,
    stockLabel: "Low Stock • Only 2 Left",
    file: [{ url: "/AARIwork.jpg", mediaType: "image" }],
  },
  {
    _id: "demo-wish-4",
    name: "Mustard Wildflower Patch",
    category: "Handwork | Silk Blend",
    price: 599,
    rating: "4.8",
    reviewsCount: 112,
    stockLabel: "In Stock",
    file: [{ url: "/dummy1.jpg", mediaType: "image" }],
  },
];

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === null) return SEED_WISHLIST;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return SEED_WISHLIST;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlistItems));
    } catch {
      // ignore storage errors
    }
  }, [wishlistItems]);

  const isWishlisted = useCallback(
    (id) => {
      if (!id) return false;
      return wishlistItems.some((item) => item._id === id);
    },
    [wishlistItems],
  );

  const addWishlist = useCallback((suit) => {
    if (!suit?._id) return false;
    setWishlistItems((prev) => {
      if (prev.some((item) => item._id === suit._id)) return prev;
      return [
        {
          _id: suit._id,
          name: suit.name,
          category: suit.category,
          price: suit.price,
          rating: suit.rating,
          reviewsCount: suit.reviewsCount,
          stockLabel: suit.stockLabel,
          badge: suit.badge,
          file: suit.file?.[0] ? [suit.file[0]] : [],
        },
        ...prev,
      ];
    });
    return true;
  }, []);

  const removeWishlist = useCallback((id) => {
    if (!id) return;
    setWishlistItems((prev) => prev.filter((item) => item._id !== id));
  }, []);

  const toggleWishlist = useCallback(
    (suit) => {
      if (!suit?._id) return { added: false };
      const exists = wishlistItems.some((item) => item._id === suit._id);
      if (exists) {
        removeWishlist(suit._id);
        return { added: false };
      } else {
        addWishlist(suit);
        return { added: true };
      }
    },
    [wishlistItems, addWishlist, removeWishlist],
  );

  const clearWishlist = useCallback(() => {
    setWishlistItems([]);
  }, []);

  const value = useMemo(
    () => ({
      wishlistItems,
      wishlistIds: wishlistItems.map((i) => i._id),
      count: wishlistItems.length,
      isWishlisted,
      addWishlist,
      removeWishlist,
      toggleWishlist,
      clearWishlist,
    }),
    [
      wishlistItems,
      isWishlisted,
      addWishlist,
      removeWishlist,
      toggleWishlist,
      clearWishlist,
    ],
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
