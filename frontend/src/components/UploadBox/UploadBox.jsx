/**
 * @file UploadBox.jsx
 * @description File upload UI for XML parcel batch imports.
 */
import { useState } from "react";

export default function UploadBox({ onUpload }) {
  const [fileName, setFileName] = useState("");

  function handleChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    onUpload(file);
  }

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", background: "#f8fafc", padding: 18, borderRadius: 20, border: "1px solid rgba(148, 163, 184, 0.24)", maxWidth: 640 }}>
      <label style={{ display: "inline-flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
        <span style={{ padding: "0.85rem 1.15rem", borderRadius: 14, background: "#eff6ff", border: "1px solid #bfdbfe", color: "#1d4ed8", fontWeight: 700 }}>
          Choose XML
        </span>
        <input type="file" accept=".xml" onChange={handleChange} style={{ display: "none" }} />
      </label>
      <span style={{ color: fileName ? "#111827" : "#64748b", minWidth: 220 }}>{fileName || "No file chosen"}</span>
    </div>
  );
}
