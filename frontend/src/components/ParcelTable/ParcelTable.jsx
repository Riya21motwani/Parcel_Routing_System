/**
 * @file ParcelTable.jsx
 * @description Displays routed parcels and allows row selection.
 */
export default function ParcelTable({ parcels, onSelect, selected }) {
  const handleKeyDown = (e) => {
    if (!parcels || parcels.length === 0) return;

    const currentIndex = parcels.findIndex((parcel) => parcel.decisionId === selected?.decisionId);
    if (e.key === "ArrowDown") {
      const nextIndex = Math.min(parcels.length - 1, Math.max(0, currentIndex + 1));
      onSelect && onSelect(parcels[nextIndex]);
      e.preventDefault();
      return;
    }

    if (e.key === "ArrowUp") {
      const prevIndex = Math.max(0, currentIndex === -1 ? 0 : currentIndex - 1);
      onSelect && onSelect(parcels[prevIndex]);
      e.preventDefault();
    }
  };

  const badgeStyle = (value) => {
    const palette = {
      Heavy: { background: "#e0f2fe", color: "#1d4ed8" },
      Regular: { background: "#dcfce7", color: "#166534" },
      Mail: { background: "#f5f3ff", color: "#5b21b6" },
      Yes: { background: "#fef3c7", color: "#92400e" },
      No: { background: "#f8fafc", color: "#475569" },
      Approved: { background: "#dcfce7", color: "#166534" },
      Pending: { background: "#f8fafc", color: "#475569" },
      "Not required": { background: "#f8fafc", color: "#475569" },
    };
    return palette[value] || { background: "#f8fafc", color: "#475569" };
  };

  const renderBadge = (value) => {
    const style = badgeStyle(value);
    return (
      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "6px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, ...style }}>
        {value}
      </span>
    );
  };

  return (
    <div tabIndex={0} onKeyDown={handleKeyDown} style={{ outline: "none" }}>
      <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0 10px" }}>
        <thead>
          <tr>
            {['#', 'Country', 'Weight (kg)', 'Value (€)', 'Department', 'Insurance', 'Status'].map((label) => (
              <th key={label} style={{ textAlign: "left", padding: "14px 18px", fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "#64748b", fontWeight: 700 }}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {parcels.map((parcel, index) => {
            const isSelected = parcel.decisionId === selected?.decisionId;
            return (
              <tr key={parcel.decisionId || index} onClick={() => onSelect && onSelect(parcel)} style={{ cursor: "pointer", background: isSelected ? "#eff6ff" : "#ffffff", borderRadius: 20, boxShadow: isSelected ? "0 16px 40px rgba(37, 99, 235, 0.12)" : "0 12px 32px rgba(15, 23, 42, 0.05)" }}>
                <td style={{ padding: "18px", fontWeight: 600 }}>{index + 1}</td>
                <td style={{ padding: "18px" }}>{parcel.address?.country || parcel.country || "-"}</td>
                <td style={{ padding: "18px" }}>{parcel.weight}</td>
                <td style={{ padding: "18px" }}>{parcel.value}</td>
                <td style={{ padding: "18px" }}>{renderBadge(parcel.departments?.[parcel.departments.length - 1] || "-")}</td>
                <td style={{ padding: "18px" }}>{renderBadge(parcel.requiresInsurance ? "Yes" : "No")}</td>
                <td style={{ padding: "18px" }}>{renderBadge(parcel.status || (parcel.requiresInsurance ? "Pending" : "Not required"))}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
