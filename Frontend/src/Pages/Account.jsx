import React, { useState, useCallback, memo } from "react";
import HeaderCom from "../components/HeaderCom";
import BottomNav from "../components/BottomNav";
import Footer from "../components/Footer";
import AccountForm from "../components/AccountForm";
import { Link } from "react-router-dom";
import { useAuth } from "../context/MyContext";
import { Skeleton as BoneyardSkeleton } from "boneyard-js/react";
import { useBoneyard } from "../utils/boneyard";
import "../styles/Account.css";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import CheckroomOutlinedIcon from "@mui/icons-material/CheckroomOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const Account = memo(() => {
  const { user, loading } = useAuth();
  const isBoneyard = useBoneyard();
  const [activeSection, setActiveSection] = useState("dashboard");
  const [editProfile, setEditProfile] = useState(false);

  const toggleEdit = useCallback(() => setEditProfile((v) => !v), []);

  const firstName = user?.fullname?.firstname || "Khush";
  const lastName = user?.fullname?.lastname || "Sran";
  const fullName = `${firstName} ${lastName}`.trim();
  const email = user?.email || "khushsran517@gmail.com";
  const phone = user?.phone || "+91 98765 43210";
  const addressLine = user?.address || "Ward no. 3, Hansliya, Pilibangan, Hanumangarh, Rajasthan";

  return (
    <BoneyardSkeleton name="account-page" loading={loading || isBoneyard}>
      <>
        <HeaderCom />
        <div className="main account-page">
          <div className="account-container">
            <div className="account-breadcrumb">Home • My Account</div>
            <h1 className="account-page-title">My Account</h1>
            <p className="account-page-subtitle">
              Welcome back, {firstName}! Manage your orders, custom measurements, and account details.
            </p>

            <div className="account-grid">
              {/* SIDEBAR */}
              <aside className="account-sidebar-card">
                <h3>Account Menu</h3>
                <ul>
                  <li>
                    <button
                      type="button"
                      className={activeSection === "dashboard" ? "active" : ""}
                      onClick={() => setActiveSection("dashboard")}
                    >
                      <DashboardOutlinedIcon fontSize="small" /> Dashboard
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className={activeSection === "orders" ? "active" : ""}
                      onClick={() => setActiveSection("orders")}
                    >
                      <Inventory2OutlinedIcon fontSize="small" /> My Orders
                      <span className="menu-subtext">1 active order</span>
                    </button>
                  </li>
                  <li>
                    <button type="button">
                      <CheckroomOutlinedIcon fontSize="small" /> Custom Suit Requests
                    </button>
                  </li>
                  <li>
                    <button type="button">
                      <LocationOnOutlinedIcon fontSize="small" /> Saved Addresses
                    </button>
                  </li>
                  <li>
                    <button type="button">
                      <FavoriteBorderIcon fontSize="small" /> Wishlist &amp; Favorites
                    </button>
                  </li>
                  <li>
                    <button type="button">
                      <CreditCardOutlinedIcon fontSize="small" /> Payment Methods
                    </button>
                  </li>
                  <li>
                    <button type="button">
                      <SettingsOutlinedIcon fontSize="small" /> Account Settings
                    </button>
                  </li>
                  <li className="logout-li">
                    <Link to="/logout">
                      <LogoutIcon fontSize="small" /> Log Out
                    </Link>
                  </li>
                </ul>
              </aside>

              {/* MAIN CONTENT */}
              <div className="account-main-col">
                {/* 3 SUMMARY CARDS */}
                <div className="account-top-cards">
                  <div className="account-mini-card">
                    <CalendarTodayOutlinedIcon className="mini-icon" />
                    <div>
                      <h4>Recent Order</h4>
                      <p className="bold">Order #RB-89660</p>
                      <p>Status: Processing</p>
                      <p>Estimated delivery: 2 days</p>
                      <span className="mini-foot">1 item</span>
                    </div>
                  </div>

                  <div className="account-mini-card">
                    <LocationOnOutlinedIcon className="mini-icon" />
                    <div>
                      <h4>Saved Address</h4>
                      <p className="bold">Ward no. 3</p>
                      <p>Hansliya, Pilibangan,</p>
                      <p>Hanumangarh, Rajasthan</p>
                    </div>
                  </div>

                  <div className="account-mini-card">
                    <WorkspacePremiumOutlinedIcon className="mini-icon" />
                    <div>
                      <h4>Loyalty Tier</h4>
                      <p className="bold">Gold Club Member</p>
                      <p>450 Points</p>
                    </div>
                  </div>
                </div>

                {/* ACCOUNT DETAILS CARD */}
                <div className="account-panel-card">
                  <div className="panel-head-row">
                    <h3>Account Details</h3>
                    <button type="button" className="btn-outline-gold" onClick={toggleEdit}>
                      {editProfile ? "Close" : "Edit Profile"}
                    </button>
                  </div>

                  <div className="account-details-grid">
                    <div>
                      <span className="detail-label">Name</span>
                      <p>{fullName}</p>
                    </div>
                    <div>
                      <span className="detail-label">Email</span>
                      <p>{email}</p>
                    </div>
                    <div>
                      <span className="detail-label">Phone</span>
                      <p>{phone}</p>
                    </div>
                  </div>

                  <p className="account-address-line">{addressLine}</p>

                  {editProfile && <AccountForm />}
                </div>

                {/* RECENT ORDER STATUS CARD */}
                <div className="account-panel-card">
                  <div className="panel-head-row">
                    <div>
                      <h3>Recent Order Status</h3>
                      <p className="sub-note">
                        Order #RB-89660 — Placed on Dec 15, 2026
                      </p>
                    </div>
                  </div>

                  <div className="recent-order-row">
                    <img src="/Handwork.jpg" alt="Mustard Wildflower Patch" />
                    <div>
                      <h4>Mustard Wildflower Patch | Handwork</h4>
                      <p>Darkwillow Wildflower embroidered with Handwork</p>
                      <strong>Rs. 599.00</strong>
                    </div>
                    <button type="button" className="btn-navy" onClick={() => {}}>
                      Track Order
                    </button>
                  </div>

                  <div className="order-steps-bar">
                    <div className="step-item done">
                      <CheckCircleIcon fontSize="small" />
                      <span>Order Placed</span>
                    </div>
                    <div className="step-item done">
                      <CheckCircleIcon fontSize="small" />
                      <span>Fabric Sourcing</span>
                    </div>
                    <div className="step-item done">
                      <CheckCircleIcon fontSize="small" />
                      <span>Hand Embroidery Completed</span>
                    </div>
                    <div className="step-item">
                      <span className="step-circle" />
                      <span>In Transit</span>
                    </div>
                  </div>
                </div>

                {/* CUSTOM SUIT DESIGN CARD */}
                <div className="account-panel-card">
                  <h3>Custom Suit Design / Request</h3>
                  <div className="bespoke-request-box">
                    <div className="bespoke-left">
                      <CheckroomOutlinedIcon />
                      <div>
                        <h4>Add New Custom Suit Request</h4>
                        <p>
                          Request custom suit request, and stitching your own design and build
                          for request bespoke Tailoring.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn-gold"
                      onClick={() => setEditProfile(true)}
                    >
                      Request Bespoke Tailoring
                    </button>
                  </div>
                </div>

                {user?.role === "admin" && (
                  <div className="account-admin-banner">
                    <span>Admin Access Enabled</span>
                    <Link to="/addnewsuit" className="btn-navy">
                      Go to Admin Dashboard → Add New Suit
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        <Footer compact />
        <BottomNav activeTab="account" />
      </>
    </BoneyardSkeleton>
  );
});

export default Account;
