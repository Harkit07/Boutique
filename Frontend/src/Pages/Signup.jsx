import React, { memo } from "react";
import HeaderCom from "../components/HeaderCom";
import AuthCom from "../components/AuthCom";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Signup = memo(() => {
  const { token } = useAuth();
  if (token) return <Navigate to="/" replace />;
  return (
    <>
      <HeaderCom />
      <div className="main">
        <AuthCom defaultTab="signup" />
      </div>
    </>
  );
});

export default Signup;
