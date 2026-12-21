import React, { useState, useCallback, useEffect, useRef, memo } from "react";
import "../styles/FilterCom.css";
import FilterListIcon from "@mui/icons-material/FilterList";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import { useLocation, useNavigate } from "react-router-dom";
import { useFilter } from "../context/MyContext";

const CATEGORY_TABS = [
  { label: "All Works", value: "All" },
  { label: "Handwork", value: "Handwork" },
  { label: "Machine Work", value: "Machine Work" },
  { label: "Aari Work", value: "AARI Work" },
  { label: "Zari & Pearl", value: "All" },
];

const SORT_OPTIONS = [
  { label: "Featured", value: "" },
  { label: "Price: Low to High", value: "Price, low to high" },
  { label: "Price: High to Low", value: "Price, high to low" },
  { label: "Alphabetically, A-Z", value: "Alphabetically, A-Z" },
  { label: "Date, new to old", value: "Date, new to old" },
];

const FilterCom = memo(() => {
  const [open, setOpen] = useState(false);
  const [selectedSortLabel, setSelectedSortLabel] = useState("Featured");
  const [localSearch, setLocalSearch] = useState("");
  const inputRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const {
    activeCategory,
    searchQuery,
    filterByCategory,
    setSortType,
    setSearchQuery,
  } = useFilter();

  // Sync local search input with context/URL
  useEffect(() => {
    setLocalSearch(searchQuery || "");
  }, [searchQuery]);

  // Auto-focus search input if ?focus=search
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get("focus") === "search") {
      inputRef.current?.focus();
    }
  }, [location.search]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = localSearch.trim();
    setSearchQuery(trimmed);

    const params = new URLSearchParams(location.search);
    if (trimmed) params.set("q", trimmed);
    else params.delete("q");
    params.delete("focus");

    const qs = params.toString();
    navigate(`/shop${qs ? `?${qs}` : ""}`, { replace: true });
  };

  const handleClearSearch = () => {
    setLocalSearch("");
    setSearchQuery("");
    const params = new URLSearchParams(location.search);
    params.delete("q");
    params.delete("focus");
    const qs = params.toString();
    navigate(`/shop${qs ? `?${qs}` : ""}`, { replace: true });
    inputRef.current?.focus();
  };

  const handleCategory = useCallback(
    (catValue, label) => {
      if (label === "Zari & Pearl") return;
      filterByCategory(catValue);
    },
    [filterByCategory],
  );

  const handleSortSelect = useCallback(
    (option) => {
      setSelectedSortLabel(option.label);
      setSortType(option.value);
      setOpen(false);
    },
    [setSortType],
  );

  return (
    <section className="collection-toolbar-wrap">
      {/* SEARCH BAR ROW */}
      <form className="collection-search-form" onSubmit={handleSearchSubmit}>
        <div className="collection-search-input-box">
          <SearchIcon fontSize="small" className="collection-search-icon" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search by suit name, craft, category, or keyword..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            aria-label="Search products"
          />
          {localSearch && (
            <button
              type="button"
              className="collection-search-clear"
              onClick={handleClearSearch}
              aria-label="Clear search"
            >
              <CloseIcon fontSize="small" />
            </button>
          )}
        </div>
        <button type="submit" className="collection-search-btn">
          Search
        </button>
      </form>

      {/* TOOLBAR ROW */}
      <div className="collection-toolbar">
        <div className="toolbar-left">
          <button type="button" className="filter-icon-btn">
            <FilterListIcon fontSize="small" /> Filter
          </button>

          <div className="category-pills-row">
            {CATEGORY_TABS.map((tab) => {
              const isActive =
                activeCategory === tab.value &&
                tab.label !== "Zari & Pearl" &&
                !searchQuery;
              return (
                <button
                  key={tab.label}
                  type="button"
                  className={`cat-pill-btn ${isActive ? "active" : ""}`}
                  onClick={() => handleCategory(tab.value, tab.label)}
                >
                  {tab.label}
                </button>
              );
            })}
            <button type="button" className="cat-pill-btn">
              Price Range
            </button>
          </div>
        </div>

        <div className="toolbar-right">
          <button
            type="button"
            className="sort-pill-btn"
            onClick={() => setOpen((v) => !v)}
          >
            Sort: {selectedSortLabel} <KeyboardArrowDownIcon fontSize="small" />
          </button>
        </div>
      </div>

      {open && (
        <div className="sort-popover-backdrop" onClick={() => setOpen(false)}>
          <div
            className="sort-popover-card"
            onClick={(e) => e.stopPropagation()}
          >
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                type="button"
                className={`sort-opt-item ${
                  selectedSortLabel === opt.label ? "active" : ""
                }`}
                onClick={() => handleSortSelect(opt)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
});

export default FilterCom;
