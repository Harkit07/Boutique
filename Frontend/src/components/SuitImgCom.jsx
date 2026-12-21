import React, { useState, memo } from "react";
import "../styles/SuitView.css";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { isVideoMedia, getMediaPoster } from "../utils/media";

const SuitImgCom = memo(({ files = [] }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const safeFiles =
    files.length > 0
      ? files
      : [{ url: "/Handwork.jpg", mediaType: "image" }];

  const current = safeFiles[activeIdx] || safeFiles[0];
  const currentIsVideo = isVideoMedia(current);

  return (
    <div className="pdp-gallery">
      <div className="pdp-main-media-wrap">
        <span className="pdp-bestseller-badge">BEST SELLER</span>

        {currentIsVideo ? (
          <video
            key={current.url}
            src={current.url}
            poster={getMediaPoster(current)}
            controls
            autoPlay
            muted
            loop
            playsInline
            className="pdp-main-media"
          />
        ) : (
          <img
            key={current.url}
            src={current.url}
            alt="Suit preview"
            className="pdp-main-media"
          />
        )}

        <div className="pdp-dots">
          {safeFiles.slice(0, 4).map((_, i) => (
            <span key={i} className={i === activeIdx ? "active" : ""} />
          ))}
        </div>

        <span className="pdp-watch-video-pill">
          <PlayArrowIcon fontSize="small" /> Watch Video
        </span>
      </div>

      <div className="pdp-thumbs-row">
        {safeFiles.slice(0, 4).map((f, idx) => {
          const video = isVideoMedia(f);
          return (
            <button
              type="button"
              key={f.url || idx}
              className={`pdp-thumb-btn ${idx === activeIdx ? "active" : ""}`}
              onClick={() => setActiveIdx(idx)}
            >
              {video ? (
                <div className="pdp-thumb-video">
                  <video
                    src={f.url}
                    poster={getMediaPoster(f)}
                    muted
                    playsInline
                    preload="metadata"
                  />
                  <span className="thumb-play-badge">
                    <PlayArrowIcon fontSize="small" />
                  </span>
                </div>
              ) : (
                <img src={f.url} alt={`Thumbnail ${idx + 1}`} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
});

export default SuitImgCom;
