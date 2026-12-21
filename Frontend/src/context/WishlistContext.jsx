import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

const STORAGE_KEY = "ravneet_wishlist_v1";

const WishlistContext = createContext(null);

const createWishlistItem = (suit) => ({
  _id: suit._id,
  name: suit.name,
  category: suit.category,
  price: suit.price,
  file: suit.file?.[0] ? [suit.file[0]] : [],
});

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error("Could not load the saved wishlist.", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlistItems));
    } catch (error) {
      console.error("Could not save the wishlist.", error);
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
    if (!suit?._id) return;
    setWishlistItems((prev) => {
      if (prev.some((item) => item._id === suit._id)) return prev;
      return [createWishlistItem(suit), ...prev];
    });
  }, []);

  const removeWishlist = useCallback((id) => {
    if (!id) return;
    setWishlistItems((prev) => prev.filter((item) => item._id !== id));
  }, []);

  const toggleWishlist = useCallback((suit) => {
    if (!suit?._id) return;
    setWishlistItems((prev) => {
      const exists = prev.some((item) => item._id === suit._id);
      return exists
        ? prev.filter((item) => item._id !== suit._id)
        : [createWishlistItem(suit), ...prev];
    });
  }, []);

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

// eslint-disable-next-line react-refresh/only-export-components
export const useWishlist = () => useContext(WishlistContext);
