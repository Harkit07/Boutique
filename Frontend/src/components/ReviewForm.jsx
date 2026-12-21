import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/MyContext";
import { toast } from "react-toastify";

const ReviewForm = ({ suit, fetchSuitDetails }) => {
  const { token } = useAuth();
  const [rating, setRating] = useState(5);
  const [about, setAbout] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!about.trim()) return toast.error("Please write a review");
    setSubmitting(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/suits/${suit._id}/reviews`,
        { rating, about },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      if (res.status === 201 || res.status === 200) {
        toast.success("Review submitted!");
        setAbout("");
        setRating(5);
        fetchSuitDetails();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit review");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="pdp-review-form-card" onSubmit={handleSubmit}>
      <h4>Share Your Experience</h4>
      <div className="pdp-star-picker">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            type="button"
            key={n}
            className={n <= rating ? "active" : ""}
            onClick={() => setRating(n)}
            aria-label={`${n} star`}
          >
            ★
          </button>
        ))}
      </div>
      <textarea
        rows="3"
        placeholder="Write your review..."
        value={about}
        onChange={(e) => setAbout(e.target.value)}
      />
      <button type="submit" className="btn-gold full-width" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
};

export default ReviewForm;
