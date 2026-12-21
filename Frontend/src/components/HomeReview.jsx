import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import "../styles/HomeReview.css";
import axios from "axios";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const FALLBACK_REVIEWS = [
  {
    _id: "r1",
    rating: 5,
    about: "The embroidery and fabric quality exceeded all expectations!",
    author: { fullname: { firstname: "Harpreet", lastname: "K." } },
  },
  {
    _id: "r2",
    rating: 5,
    about: "Stunning handwork and perfect fit. Received so many compliments!",
    author: { fullname: { firstname: "Preeti", lastname: "S." } },
  },
  {
    _id: "r3",
    rating: 5,
    about: "Authentic Punjabi suit with beautiful zari detailing. Loved it!",
    author: { fullname: { firstname: "Jasmeet", lastname: "K." } },
  },
];

const useFeaturedReviews = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["featuredReviews"],
    queryFn: async () => {
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/suits/featured-reviews`,
      );
      return response.data.homeReviews || [];
    },
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  return { reviews: data || [], loading: isLoading };
};

const HomeReview = () => {
  const { reviews: fetchedReviews, loading } = useFeaturedReviews();
  const reviews = fetchedReviews.length > 0 ? fetchedReviews : FALLBACK_REVIEWS;
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (reviews.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [reviews.length]);

  if (loading && fetchedReviews.length === 0) return null;

  const prev = () => setCurrentIndex((p) => (p - 1 + reviews.length) % reviews.length);
  const next = () => setCurrentIndex((p) => (p + 1) % reviews.length);

  return (
    <section className="home-reviews-section">
      <div className="home-reviews-container">
        <h2 className="section-title">Real Voices. Real Looks.</h2>

        <div className="reviews-desktop-grid">
          {reviews.slice(0, 3).map((review, idx) => (
            <div className="review-quote-card" key={review._id || idx}>
              <div className="review-stars">★★★★★</div>
              <p className="review-quote-text">"{review.about}"</p>
              <span className="review-quote-author">
                — {review.author?.fullname?.firstname} {review.author?.fullname?.lastname}
              </span>
            </div>
          ))}
        </div>

        <div className="reviews-mobile-carousel">
          <button type="button" className="carousel-nav-btn" onClick={prev} aria-label="Previous">
            <ArrowBackIosNewIcon fontSize="small" />
          </button>

          <div className="review-mobile-card">
            <div className="review-stars">★★★★★</div>
            <p className="review-quote-text">"{reviews[currentIndex]?.about}"</p>
            <span className="review-quote-author">
              — {reviews[currentIndex]?.author?.fullname?.firstname}{" "}
              {reviews[currentIndex]?.author?.fullname?.lastname}
            </span>
          </div>

          <button type="button" className="carousel-nav-btn" onClick={next} aria-label="Next">
            <ArrowForwardIosIcon fontSize="small" />
          </button>
        </div>

        <div className="reviews-dots">
          {reviews.slice(0, 3).map((_, idx) => (
            <button
              type="button"
              key={idx}
              className={`review-dot ${idx === currentIndex % 3 ? "active" : ""}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Review ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeReview;
