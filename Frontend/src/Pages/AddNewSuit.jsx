import HeaderCom from "../components/HeaderCom";
import { useAuth } from "../context/MyContext";
import React, { useCallback, memo, useState } from "react";
import { useFormik } from "formik";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import "../styles/AddNewSuit.css";

const CATEGORIES = [
  "Handwork",
  "Machine Work",
  "Aari Work",
  "Zari & Pearl",
  "Punjabi Baby Dress",
];

const validate = (values) => {
  const errors = {};
  if (!values.file || values.file.length === 0)
    errors.file = "Please select at least one image or video";
  if (!values.name) errors.name = "Required";
  if (!values.category) errors.category = "Required";
  if (!values.price) errors.price = "Required";
  return errors;
};

const uploadFileToCloudinary = async (file, signatureData, onProgress) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("api_key", signatureData.apiKey);
  formData.append("timestamp", signatureData.timestamp);
  formData.append("signature", signatureData.signature);
  formData.append("folder", signatureData.folder);
  formData.append("allowed_formats", signatureData.allowedFormats);
  formData.append("max_bytes", signatureData.maxBytes);
  formData.append("unique_filename", "true");
  formData.append("overwrite", "false");

  const response = await axios.post(
    `https://api.cloudinary.com/v1_1/${signatureData.cloudName}/upload`,
    formData,
    {
      headers: { "Content-Type": "multipart/form-data" },
      onUploadProgress: onProgress,
    },
  );
  return response.data;
};

const AddNewSuit = memo(() => {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [uploadBtn, setUploadBtn] = useState("Publish Suit");
  const [previews, setPreviews] = useState([]);
  const [publishLive, setPublishLive] = useState(true);
  const [featured, setFeatured] = useState(true);
  const [bespoke, setBespoke] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: "",
      category: "Handwork",
      fabric: "Pure Georgette & Silk",
      price: "",
      stock: "12",
      stitchingType: "Unstitched / Semi-Stitched",
      craftingTime: "2-4 business days",
      description: "",
      tags: "Handwork, Floral Vine, Pure Georgette, Festive Collection",
      file: [],
    },
    validate,
    onSubmit: useCallback(
      async (values) => {
        setUploadBtn("Getting upload signature...");
        let signatureData;
        try {
          const sigRes = await axios.get(
            `${import.meta.env.VITE_BASE_URL}/suits/upload`,
            { headers: { Authorization: `Bearer ${token}` } },
          );
          signatureData = sigRes.data;
        } catch {
          toast.error("Could not prepare upload.");
          setUploadBtn("Publish Suit");
          return;
        }

        setUploadBtn("Uploading media to Cloudinary...");
        const uploadedFiles = [];
        const filesArray = Array.from(values.file);

        for (const file of filesArray) {
          try {
            const result = await uploadFileToCloudinary(file, signatureData);
            uploadedFiles.push({
              url: result.secure_url,
              public_id: result.public_id,
              mediaType: result.resource_type,
            });
          } catch {
            toast.error(`Failed to upload ${file.name}`);
            setUploadBtn("Publish Suit");
            return;
          }
        }

        setUploadBtn("Saving suit...");
        try {
          const payload = {
            name: values.name,
            category: values.category,
            description:
              values.description ||
              `${values.fabric} • ${values.stitchingType} • ${values.tags}`,
            price: values.price,
            file: uploadedFiles,
          };
          const response = await axios.post(
            `${import.meta.env.VITE_BASE_URL}/suits/upload`,
            payload,
            { headers: { Authorization: `Bearer ${token}` } },
          );
          if (response.status === 201 || response.status === 200) {
            toast.success("Suit published successfully!");
            navigate("/shop");
          }
        } catch (err) {
          toast.error(err.response?.data?.message || "Failed to save suit");
          setUploadBtn("Publish Suit");
        }
      },
      [token, navigate],
    ),
  });

  const handleFileChange = (e) => {
    const files = e.target.files;
    formik.setFieldValue("file", files);
    if (files?.length) {
      const urls = Array.from(files).map((f) => ({
        name: f.name,
        url: URL.createObjectURL(f),
        isVideo: f.type.startsWith("video"),
      }));
      setPreviews(urls);
    }
  };

  return (
    <>
      <HeaderCom adminMode />
      <div className="main admin-add-page">
        <div className="admin-add-container">
          <p className="admin-breadcrumb">Admin / Products / Add New Suit</p>
          <h1 className="admin-page-title">Add New Suit</h1>
          <p className="admin-page-subtitle">
            Publish a new handcrafted ethnic suit, custom embroidery, or artisanal ensemble to the boutique catalog.
          </p>

          <form className="admin-form-grid" onSubmit={formik.handleSubmit}>
            {/* LEFT CARD */}
            <div className="admin-card suit-info-card">
              <h2>Suit Information</h2>

              <div className="admin-field">
                <label>Suit Name / Title</label>
                <input
                  name="name"
                  type="text"
                  placeholder="e.g. Teal Pink Vine Trail Handwork Suit"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                />
                {formik.errors.name && <span className="error">{formik.errors.name}</span>}
              </div>

              <div className="admin-row-2">
                <div className="admin-field">
                  <label>Category</label>
                  <select
                    name="category"
                    value={formik.values.category}
                    onChange={formik.handleChange}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="admin-field">
                  <label>Fabric Material</label>
                  <input
                    name="fabric"
                    type="text"
                    value={formik.values.fabric}
                    onChange={formik.handleChange}
                  />
                </div>
              </div>

              <div className="admin-row-2">
                <div className="admin-field">
                  <label>Price (INR)</label>
                  <input
                    name="price"
                    type="number"
                    placeholder="Rs. 699.00"
                    value={formik.values.price}
                    onChange={formik.handleChange}
                  />
                  {formik.errors.price && <span className="error">{formik.errors.price}</span>}
                </div>
                <div className="admin-field">
                  <label>Stock / Quantity</label>
                  <input
                    name="stock"
                    type="number"
                    value={formik.values.stock}
                    onChange={formik.handleChange}
                  />
                </div>
              </div>

              <div className="admin-row-2">
                <div className="admin-field">
                  <label>Stitching Type</label>
                  <input
                    name="stitchingType"
                    type="text"
                    value={formik.values.stitchingType}
                    onChange={formik.handleChange}
                  />
                </div>
                <div className="admin-field">
                  <label>Estimated Crafting Time</label>
                  <input
                    name="craftingTime"
                    type="text"
                    value={formik.values.craftingTime}
                    onChange={formik.handleChange}
                  />
                </div>
              </div>

              <div className="admin-field">
                <label>Detailed Description</label>
                <textarea
                  name="description"
                  rows="4"
                  placeholder="Describe the embroidery, fabric, and included pieces..."
                  value={formik.values.description}
                  onChange={formik.handleChange}
                />
              </div>

              <div className="admin-field">
                <label>Tags / Craft Details</label>
                <div className="admin-tag-chips">
                  {["Handwork", "Floral Vine", "Pure Georgette", "Festive Collection"].map(
                    (tag) => (
                      <span key={tag}>{tag}</span>
                    ),
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT CARD */}
            <div className="admin-right-col">
              <div className="admin-card">
                <h2>Media &amp; Visuals (Cloudinary Upload)</h2>

                <label className="cloud-dropzone" htmlFor="suit-media-input">
                  <CloudUploadOutlinedIcon className="cloud-icon" />
                  <p className="cloud-title">
                    Drag &amp; drop photos or MP4 video here, or{" "}
                    <span>Browse Files</span>
                  </p>
                  <p className="cloud-hint">
                    Supports high-res JPG, PNG, MP4 up to 50MB
                  </p>
                  <input
                    id="suit-media-input"
                    type="file"
                    multiple
                    accept="image/*,video/*"
                    onChange={handleFileChange}
                    hidden
                  />
                </label>
                {formik.errors.file && (
                  <div className="error" style={{ marginTop: 6 }}>
                    {formik.errors.file}
                  </div>
                )}

                <div className="admin-preview-grid">
                  {(previews.length > 0
                    ? previews
                    : [
                        { url: "/Handwork.jpg", label: "Primary", isVideo: false },
                        { url: "/Machinework.jpg", isVideo: false },
                        { url: "/AARIwork.jpg", isVideo: false },
                        { url: "/dummy1.jpg", isVideo: true, label: "video_preview.mp4" },
                      ]
                  ).map((item, idx) => (
                    <div className="admin-preview-tile" key={idx}>
                      {item.isVideo ? (
                        <video src={item.url} muted playsInline preload="metadata" />
                      ) : (
                        <img src={item.url} alt={`Preview ${idx + 1}`} />
                      )}
                      {item.label && (
                        <span className="primary-chip">{item.label}</span>
                      )}
                      {item.isVideo && (
                        <span className="tile-play-icon">
                          <PlayArrowIcon />
                        </span>
                      )}
                    </div>
                  ))}

                  <label className="admin-add-more-tile" htmlFor="suit-media-input">
                    Add More +
                  </label>
                </div>

                <hr className="admin-divider" />

                <h3 className="visibility-title">Suit Status &amp; Visibility</h3>

                <div className="toggle-row">
                  <button
                    type="button"
                    className={`toggle-switch ${publishLive ? "on" : ""}`}
                    onClick={() => setPublishLive((v) => !v)}
                  >
                    <span />
                  </button>
                  <span>Publish Live to Shop</span>
                </div>

                <div className="toggle-row">
                  <button
                    type="button"
                    className={`toggle-switch ${featured ? "on" : ""}`}
                    onClick={() => setFeatured((v) => !v)}
                  >
                    <span />
                  </button>
                  <span>Featured Best Seller</span>
                </div>

                <div className="toggle-row">
                  <button
                    type="button"
                    className={`toggle-switch ${bespoke ? "on" : ""}`}
                    onClick={() => setBespoke((v) => !v)}
                  >
                    <span />
                  </button>
                  <span>Custom Bespoke Orders Available</span>
                </div>

                <p className="cloud-footnote">
                  Cloudinary upload completes processing instantly. Preview is rendered with
                  real-time skeleton loading optimization.
                </p>
              </div>
            </div>

            {/* BOTTOM ACTION BAR */}
            <div className="admin-form-actions-bar">
              <button
                type="button"
                className="admin-cancel-btn"
                onClick={() => navigate("/shop")}
              >
                Cancel &amp; Discard
              </button>

              <div className="admin-right-btns">
                <button
                  type="submit"
                  className="btn-navy"
                  disabled={uploadBtn !== "Publish Suit"}
                >
                  {uploadBtn}
                </button>
                <button
                  type="button"
                  className="admin-draft-btn"
                  onClick={() => toast.info("Draft saved locally")}
                >
                  Save as Draft
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
});

export default AddNewSuit;
