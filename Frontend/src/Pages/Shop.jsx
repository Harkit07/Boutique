import HeaderCom from "../components/HeaderCom";
import BottomNav from "../components/BottomNav";
import ImageCom from "../components/ImageCom";
import Footer from "../components/Footer";
import { useAuth, useFilter } from "../context/MyContext";
import React, { useEffect, memo } from "react";
import { useSearchParams } from "react-router-dom";
import FilterCom from "../components/FilterCom";
import { Skeleton as BoneyardSkeleton } from "boneyard-js/react";
import { useBoneyard } from "../utils/boneyard";
import "../styles/ShopCom.css";

const Shop = memo(() => {
  const { loading } = useAuth();
  const {
    filteredSuits,
    searchQuery,
    setSearchQuery,
    filterByCategory,
    isFiltering,
  } = useFilter();
  const isBoneyard = useBoneyard();
  const [searchParams] = useSearchParams();

  // Sync URL ?q= and ?category= into FilterContext
  useEffect(() => {
    const q = searchParams.get("q") || "";
    const cat = searchParams.get("category") || "All";
    setSearchQuery(q);
    filterByCategory(cat);
  }, [searchParams, setSearchQuery, filterByCategory]);

  const count = filteredSuits.length;

  return (
    <BoneyardSkeleton name="shop-page" loading={loading || isBoneyard}>
      <>
        <HeaderCom />
        <div className="main shop-page">
          <div className="shop-hero-header">
            <p className="shop-breadcrumb">Home / Shop / All Products</p>
            <h1 className="shop-title">Our Collection</h1>
            <p className="shop-subtitle">
              Handcrafted luxury embroidered suits from Punjab
            </p>
            <p className="shop-count">
              {searchQuery
                ? `Showing ${count} result${count === 1 ? "" : "s"} for "${searchQuery}"`
                : isFiltering
                  ? `${count} matching design${count === 1 ? "" : "s"} available`
                  : `${count || 24} Authentic Designs Available`}
            </p>
          </div>

          <FilterCom />
          <ImageCom />
        </div>
        <Footer compact />
        <BottomNav activeTab="shop" />
      </>
    </BoneyardSkeleton>
  );
});

export default Shop;
