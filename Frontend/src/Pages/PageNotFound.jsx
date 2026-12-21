import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Policy.css";

const PageNotFound = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "var(--color-cream)",
        padding: "24px",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "8px" }}>404</h1>
      <p style={{ color: "var(--color-text-secondary)", marginBottom: "20px" }}>
        The page you are looking for could not be found.
      </p>
      <button type="button" className="btn-navy" onClick={() => navigate("/")}>
        Back to Boutique Home
      </button>
    </div>
  );
};

export default PageNotFound;
