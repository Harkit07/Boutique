import {
  createContext,
  useContext,
  useReducer,
  useMemo,
  useCallback,
} from "react";
import { useSuits } from "./SuitsContext";

const initialState = {
  category: "All",
  priceRange: { min: null, max: null },
  sortBy: "",
  searchQuery: "",
};

function filterReducer(state, action) {
  switch (action.type) {
    case "SET_CATEGORY":
      return { ...state, category: action.payload };
    case "SET_PRICE_RANGE":
      return { ...state, priceRange: action.payload };
    case "SET_SORT_BY":
      return { ...state, sortBy: action.payload };
    case "SET_SEARCH_QUERY":
      return { ...state, searchQuery: action.payload };
    case "CLEAR_FILTERS":
      return initialState;
    default:
      return state;
  }
}

const FilterContext = createContext(null);

export function FilterProvider({ children }) {
  const { allSuit } = useSuits();
  const [state, dispatch] = useReducer(filterReducer, initialState);

  const filteredAndSortedSuits = useMemo(() => {
    let suits = [...allSuit];

    // Category filter
    if (state.category !== "All") {
      suits = suits.filter((s) => s.category === state.category);
    }

    // Search filter (name / category / description)
    const q = state.searchQuery.trim().toLowerCase();
    if (q) {
      suits = suits.filter((s) => {
        const name = (s.name || "").toLowerCase();
        const category = (s.category || "").toLowerCase();
        const description = (s.description || "").toLowerCase();
        return (
          name.includes(q) || category.includes(q) || description.includes(q)
        );
      });
    }

    // Price filter
    const { min, max } = state.priceRange;
    if (min !== null) suits = suits.filter((s) => s.price >= min);
    if (max !== null) suits = suits.filter((s) => s.price <= max);

    // Sorting
    switch (state.sortBy) {
      case "Price, low to high":
        return suits.sort((a, b) => a.price - b.price);
      case "Price, high to low":
        return suits.sort((a, b) => b.price - a.price);
      case "Alphabetically, A-Z":
        return suits.sort((a, b) => a.name.localeCompare(b.name));
      case "Alphabetically, Z-A":
        return suits.sort((a, b) => b.name.localeCompare(a.name));
      case "Date, new to old":
        return suits.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
        );
      case "Date, old to new":
        return suits.sort(
          (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
        );
      default:
        return suits;
    }
  }, [
    allSuit,
    state.category,
    state.priceRange,
    state.sortBy,
    state.searchQuery,
  ]);

  const filterByCategory = useCallback((category) => {
    dispatch({ type: "SET_CATEGORY", payload: category });
  }, []);

  const filterByPrice = useCallback((min, max = null) => {
    dispatch({ type: "SET_PRICE_RANGE", payload: { min, max } });
  }, []);

  const setSortType = useCallback((sortBy) => {
    dispatch({ type: "SET_SORT_BY", payload: sortBy });
  }, []);

  const setSearchQuery = useCallback((query) => {
    dispatch({ type: "SET_SEARCH_QUERY", payload: query || "" });
  }, []);

  const clearFilters = useCallback(() => {
    dispatch({ type: "CLEAR_FILTERS" });
  }, []);

  const isFiltering =
    state.category !== "All" ||
    state.searchQuery.trim() !== "" ||
    state.priceRange.min !== null ||
    state.priceRange.max !== null ||
    state.sortBy !== "";

  const value = useMemo(
    () => ({
      filteredSuits: filteredAndSortedSuits,
      filterByCategory,
      filterByPrice,
      setSortType,
      setSearchQuery,
      clearFilters,
      activeCategory: state.category,
      sortType: state.sortBy,
      searchQuery: state.searchQuery,
      isFiltering,
      totalSuits: allSuit.length,
    }),
    [
      filteredAndSortedSuits,
      filterByCategory,
      filterByPrice,
      setSortType,
      setSearchQuery,
      clearFilters,
      state.category,
      state.sortBy,
      state.searchQuery,
      isFiltering,
      allSuit.length,
    ],
  );

  return (
    <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useFilter = () => useContext(FilterContext);
