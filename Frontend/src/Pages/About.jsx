import React, { memo } from "react";
import HeaderCom from "../components/HeaderCom";
import BottomNav from "../components/BottomNav";
import Footer from "../components/Footer";
import "../styles/About.css";
import { Skeleton as BoneyardSkeleton } from "boneyard-js/react";
import { useAuth } from "../context/MyContext";
import { useBoneyard } from "../utils/boneyard";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";

const About = memo(() => {
  const { loading } = useAuth();
  const isBoneyard = useBoneyard();

  return (
    <BoneyardSkeleton name="about-page" loading={loading || isBoneyard}>
      <>
        <HeaderCom />
        <div className="main about-page">
          <section className="about-hero">
            <div className="about-emblem-large">
              <img src="/logo.jpg" alt="Ravneet Boutique Emblem" />
            </div>
            <h1>Where Elegance Meets Individuality</h1>
            <p>
              Crafting timeless Indian ethnic wear, delicate handwork, and bespoke heritage
              ensembles since 2012.
            </p>
          </section>

          <section className="about-collage-wrap">
            <div className="about-collage-grid">
              <img src="/Handwork.jpg" alt="Artisans crafting embroidery" />
              <img src="/Machinework.jpg" alt="Boutique studio" />
            </div>

            <div className="about-heritage-grid">
              <div className="about-founder-photo">
                <img src="/AARIwork.jpg" alt="Khush Sran - Founder" />
                <div className="founder-caption">
                  <strong>Khush Sran</strong>
                  <span>Founder &amp; Creative Director</span>
                </div>
              </div>

              <div className="about-heritage-text">
                <span className="pill-tag">OUR JOURNEY &amp; HERITAGE</span>
                <h2>A Passion for Timeless Heritage</h2>
                <p>
                  Ravneet Boutique was founded with a passion for timeless fashion and modern
                  elegance. Every piece is thoughtfully curated to bring confidence, grace, and
                  sophistication into your wardrobe.
                </p>
                <p>
                  Led by Khush Sran, our boutique celebrates individuality and empowers women to
                  express themselves through authentic handwork, traditional craftsmanship, and
                  contemporary silhouettes.
                </p>
                <p>
                  Based in Hanumangarh, Rajasthan, we connect local artisan weavers with modern
                  women worldwide.
                </p>
                <div className="founder-signature">Khush Sran</div>
              </div>
            </div>
          </section>

          <section className="about-promise-section">
            <h2>Our Promise</h2>
            <p className="about-promise-sub">
              Dedicated to quality, community, and heritage craft.
            </p>

            <div className="about-promise-grid">
              <div className="promise-card">
                <WorkspacePremiumOutlinedIcon className="promise-icon" />
                <h3>Personalised Customer Experience</h3>
                <p>
                  Tailored consultations, bespoke measurement assistance, and dedicated support
                  for every single patron.
                </p>
              </div>

              <div className="promise-card">
                <AutoAwesomeOutlinedIcon className="promise-icon" />
                <h3>Authentic Craftsmanship</h3>
                <p>
                  100% genuine handwork, intricate aari, zardosi, and hand-embroidered details
                  woven by master artisans.
                </p>
              </div>

              <div className="promise-card">
                <LocalShippingOutlinedIcon className="promise-icon" />
                <h3>Fast &amp; Secure Delivery</h3>
                <p>
                  Carefully packaged, quality-checked heritage suits delivered across India
                  within 1–3 business days.
                </p>
              </div>
            </div>
          </section>

          <section className="about-atelier-section">
            <h2>Inside Our Atelier</h2>
            <div className="atelier-grid">
              <img src="/Handwork.jpg" alt="Embroidery frame" />
              <img src="/AARIwork.jpg" alt="Thread spools" />
              <img src="/Machinework.jpg" alt="Boutique racks" />
            </div>
          </section>

          <section className="visit-boutique-card">
            <h2>Visit Our Boutique</h2>
            <p className="visit-address">
              Ravneet Boutique Pvt. Ltd. | Ward No. 3, Hansliya, Pilibangan 335803, Hanumangarh,
              Rajasthan, India
            </p>
            <div className="visit-contact-row">
              <span><PhoneOutlinedIcon fontSize="small" /> +91 88904 36710</span>
              <span><MailOutlinedIcon fontSize="small" /> ravneetboutique5@gmail.com</span>
              <span><LocationOnOutlinedIcon fontSize="small" /> Hanumangarh, Rajasthan</span>
              <button
                type="button"
                className="btn-outline-gold"
                onClick={() =>
                  window.open("https://ig.me/m/ravneet_boutique9783?text=Hi", "_blank")
                }
              >
                Book an Appointment
              </button>
            </div>
          </section>
        </div>
        <Footer compact />
        <BottomNav activeTab="account" />
      </>
    </BoneyardSkeleton>
  );
});

export default About;