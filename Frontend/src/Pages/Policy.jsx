import React, { useState, memo } from "react";
import HeaderCom from "../components/HeaderCom";
import BottomNav from "../components/BottomNav";
import Footer from "../components/Footer";
import "../styles/Policy.css";
import { Skeleton as BoneyardSkeleton } from "boneyard-js/react";
import { useAuth } from "../context/MyContext";
import { useBoneyard } from "../utils/boneyard";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ReplayOutlinedIcon from "@mui/icons-material/ReplayOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import ContentCutOutlinedIcon from "@mui/icons-material/ContentCutOutlined";
import HelpOutlinedIcon from "@mui/icons-material/HelpOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";

const TABS = [
  {
    id: "terms",
    label: "Terms & Conditions",
    icon: <DescriptionOutlinedIcon fontSize="small" />,
  },
  {
    id: "return",
    label: "Return & Refund Policy",
    icon: <ReplayOutlinedIcon fontSize="small" />,
  },
  {
    id: "shipping",
    label: "Shipping & Delivery",
    icon: <LocalShippingOutlinedIcon fontSize="small" />,
  },
  {
    id: "privacy",
    label: "Privacy Policy",
    icon: <LockOutlinedIcon fontSize="small" />,
  },
  {
    id: "custom",
    label: "Custom Tailoring Policy",
    icon: <ContentCutOutlinedIcon fontSize="small" />,
  },
  {
    id: "faq",
    label: "FAQs & Support",
    icon: <HelpOutlinedIcon fontSize="small" />,
  },
];

const Policy = memo(({ initialTab = "terms" }) => {
  const { loading } = useAuth();
  const isBoneyard = useBoneyard();
  const [activeTab, setActiveTab] = useState(initialTab);

  return (
    <BoneyardSkeleton name="policy-page" loading={loading || isBoneyard}>
      <>
        <HeaderCom />
        <div className="main policy-page">
          <div className="policy-header-center">
            <p className="policy-breadcrumb">Home / Store Policies &amp; Terms</p>
            <h1>Terms, Conditions &amp; Return Policies</h1>
            <p>
              Review our store policies, shipping guidelines, returns, and customer agreements
              for a seamless shopping experience.
            </p>
          </div>

          <div className="policy-layout-grid">
            <aside className="policy-sidebar">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={activeTab === tab.id ? "active" : ""}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
            </aside>

            <article className="policy-content-card">
              {activeTab === "terms" && (
                <>
                  <h2>Terms &amp; Conditions</h2>
                  <p className="last-updated">Last Updated: December 2026</p>
                  <hr />

                  <h3>1. Introduction &amp; Acceptance</h3>
                  <p>
                    Welcome to Ravneet Boutique. By accessing and using our website, placing an
                    order, or browsing our handcrafted ethnic collection, you agree to comply
                    with and be bound by these terms.
                  </p>

                  <h3>2. Handcrafted &amp; Artisanal Nature</h3>
                  <p>
                    Every suit, embroidery pattern, and fabric piece in our catalog is
                    handcrafted. Minor variations in threadwork, color shade, and embellishments
                    are natural characteristics of authentic handwork, aari, and zardozi
                    craftsmanship.
                  </p>

                  <h3>3. Order Placement &amp; Custom Sizing</h3>
                  <p>
                    Orders for unstitched, semi-stitched, or custom tailored suits are processed
                    within 1–3 business days. Custom bespoke orders are handcrafted according to
                    the measurements provided.
                  </p>

                  <h3>4. Return &amp; Refund Policy</h3>
                  <p>
                    We offer a 7-day hassle-free return policy on standard unstitched suit
                    materials in their original, unwashed, and uncut condition. Custom-tailored
                    items are non-returnable unless defective upon arrival.
                  </p>

                  <h3>5. Shipping &amp; Dispatch</h3>
                  <p>
                    Complimentary shipping across India. Standard delivery times range from 3–5
                    business days depending on region.
                  </p>

                  <h3>6. Intellectual Property</h3>
                  <p>
                    All designs, photography, logo branding, and content are the sole property
                    of Ravneet Boutique.
                  </p>
                </>
              )}

              {activeTab === "return" && (
                <>
                  <h2>Return &amp; Refund Policy</h2>
                  <p className="last-updated">Hassle-Free 7-Day Returns</p>
                  <hr />
                  <h3>Return Eligibility</h3>
                  <p>
                    Returns or exchanges must be requested within 7 days of delivery. Items must
                    remain unused with original tags attached. Custom bespoke stitching is
                    non-returnable unless defective.
                  </p>
                  <h3>Refund Timeline</h3>
                  <p>
                    Once quality inspection is complete, refunds are credited to the original
                    payment method within 4–6 business days.
                  </p>
                </>
              )}

              {activeTab === "shipping" && (
                <>
                  <h2>Shipping &amp; Delivery</h2>
                  <p className="last-updated">Complimentary India-Wide Shipping</p>
                  <hr />
                  <h3>Dispatch Window</h3>
                  <p>
                    All in-stock suits are dispatched within 1–3 business days from our
                    Hanumangarh atelier. Tracking details are shared via email and WhatsApp.
                  </p>
                </>
              )}

              {activeTab === "privacy" && (
                <>
                  <h2>Privacy Policy</h2>
                  <p className="last-updated">Your Data Is Safe With Us</p>
                  <hr />
                  <p>
                    We only collect essential order details (name, address, phone, email) to
                    fulfill purchases and provide order updates. We never sell customer data.
                  </p>
                </>
              )}

              {activeTab === "custom" && (
                <>
                  <h2>Custom Tailoring Policy</h2>
                  <p className="last-updated">Bespoke Measurements</p>
                  <hr />
                  <p>
                    Custom tailoring orders (+Rs. 250) include personalized sizing and
                    hand-stitching by our master tailors. Please double-check measurements
                    before confirming your order.
                  </p>
                </>
              )}

              {activeTab === "faq" && (
                <>
                  <h2>FAQs &amp; Support</h2>
                  <p className="last-updated">We Are Here To Help</p>
                  <hr />
                  <h3>Are the suits stitched?</h3>
                  <p>
                    Our catalog features semi-stitched and unstitched suit materials with
                    optional custom tailoring at checkout.
                  </p>
                </>
              )}

              <div className="policy-assist-box">
                <PhoneOutlinedIcon className="assist-icon" />
                <div>
                  <strong>Need assistance?</strong>
                  <p>
                    Reach our support team at{" "}
                    <a href="mailto:support@ravneetboutique.com">
                      support@ravneetboutique.com
                    </a>{" "}
                    or <a href="tel:+918890436710">+91-8890436710</a>.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
        <Footer compact />
        <BottomNav activeTab="account" />
      </>
    </BoneyardSkeleton>
  );
});

export default Policy;