import React, { useState } from "react";
import axios from "axios";
import { baseURL } from "../api/baseUrl";

const ShareNote = ({ noteId, token }) => {
  const [shareUrl, setShareUrl] = useState("");
  const [error, setError] = useState("");

  const handleShare = async () => {
    try {
      const res = await axios.post(
        `${baseURL}/api/notes/share/${noteId}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setShareUrl(res.data.shareUrl);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to generate share link.");
    }
  };

  return (
    <div className="share-note">
      <button onClick={handleShare}>Share Note</button>
      {shareUrl && (
        <p>
          Shareable URL:{" "}
          <a href={shareUrl} target="_blank" rel="noopener noreferrer">
            {shareUrl}
          </a>
        </p>
      )}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default ShareNote;
