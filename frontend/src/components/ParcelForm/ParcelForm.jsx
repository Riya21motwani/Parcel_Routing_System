/**
 * @file ParcelForm.jsx
 * @description Manual parcel entry form for creating routing requests.
 */
import { useState } from "react";

export default function ParcelForm({ onSubmit }) {
  const [parcel, setParcel] = useState({
    country: "",
    weight: "",
    value: "",
  });

  function updateField(field, value) {
    setParcel((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      country: parcel.country,
      weight: Number(parcel.weight),
      value: Number(parcel.value),
    });
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <div style={{ minWidth: 220 }}>
        <label style={{ display: "block", marginBottom: 6, color: "#475569" }}>Destination country</label>
        <input value={parcel.country} onChange={(e) => updateField("country", e.target.value)} style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid #cbd5e1" }} placeholder="Country" />
      </div>
      <div style={{ width: 160 }}>
        <label style={{ display: "block", marginBottom: 6, color: "#475569" }}>Weight (kg)</label>
        <input type="number" step="0.01" value={parcel.weight} onChange={(e) => updateField("weight", e.target.value)} style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid #cbd5e1" }} placeholder="Weight" required />
      </div>
      <div style={{ width: 160 }}>
        <label style={{ display: "block", marginBottom: 6, color: "#475569" }}>Value (€)</label>
        <input type="number" step="0.01" value={parcel.value} onChange={(e) => updateField("value", e.target.value)} style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid #cbd5e1" }} placeholder="Value" required />
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", marginTop: 10 }}>
        <button type="submit" style={{ padding: "12px 18px", borderRadius: 14, border: "none", background: "#2563eb", color: "white", fontWeight: 700, cursor: "pointer" }}>
          Route parcel
        </button>
      </div>
    </form>
  );
}
