import "./App.css";
import { Route, Routes, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import { ToastContainer } from "react-toastify";
import ScrollToTop from "./components/ScrollToTop";
import { Skeleton as BoneyardSkeleton } from "boneyard-js/react";
import Login from "./Pages/Login";
import Home from "./Pages/Home";

const Account = lazy(() => import("./Pages/Account"));
const Shop = lazy(() => import("./Pages/Shop"));
const Signup = lazy(() => import("./Pages/Signup"));
const Logout = lazy(() => import("./Pages/Logout"));
const ResetPass = lazy(() => import("./Pages/ResetPass"));
const AddNewSuit = lazy(() => import("./Pages/AddNewSuit"));
const SuitView = lazy(() => import("./Pages/SuitView"));
const Wishlist = lazy(() => import("./Pages/Wishlist"));
const About = lazy(() => import("./Pages/About"));
const Policy = lazy(() => import("./Pages/Policy"));
const ReturnPolicy = lazy(() => import("./Pages/ReturnPolicy"));
const TermConditions = lazy(() => import("./Pages/TermConditions"));
const Cart = lazy(() => import("./Pages/Cart"));

import UserProtectedWrapper from "./components/UserProtectedWrapper";
import AdminProtectedWrapper from "./components/AdminProtectedWrapper";
import ErrorBoundary from "./components/ErrorBoundary";
import PageNotFound from "./Pages/PageNotFound";

function App() {
  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        className="toast-center"
      />
      <ScrollToTop />
      <Suspense fallback={<BoneyardSkeleton name="app-fallback" />}>
        <ErrorBoundary>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="/" element={<Home />} />
            <Route
              path="/account"
              element={
                <UserProtectedWrapper>
                  <Account />
                </UserProtectedWrapper>
              }
            />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route
              path="/cart"
              element={
                <UserProtectedWrapper>
                  <Cart />
                </UserProtectedWrapper>
              }
            />
            <Route
              path="/addnewsuit"
              element={
                <UserProtectedWrapper>
                  <AdminProtectedWrapper>
                    <AddNewSuit />
                  </AdminProtectedWrapper>
                </UserProtectedWrapper>
              }
            />
            <Route path="/suit/:id" element={<SuitView />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/logout" element={<Logout />} />
            <Route path="/resetpass" element={<ResetPass />} />
            <Route path="/about" element={<About />} />
            <Route path="/policy" element={<Policy />} />
            <Route path="/policies" element={<Policy />} />
            <Route path="/returnpolicy" element={<ReturnPolicy />} />
            <Route path="/termandconditions" element={<TermConditions />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </ErrorBoundary>
      </Suspense>
    </>
  );
}

export default App;
