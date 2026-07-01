/**
 * @file ParcelDetails.jsx
 * @description Shows parcel details and insurance approval actions.
 */
export default function ParcelDetails({ parcel, onApprove, getStatus }) {
  if (!parcel) {
    return (
      <div style={{ minWidth: 320 }}>
        <p>Select a parcel</p>
      </div>
    );
  }

  const status = getStatus ? getStatus(parcel) : parcel.status || (parcel.requiresInsurance ? "Pending" : "Not required");
  const needsApproval = parcel.requiresInsurance && status === "Pending";
  const weightPct = Math.min(100, (Number(parcel.weight || 0) / 200) * 100);
  const valuePct = Math.min(100, (Number(parcel.value || 0) / 10000) * 100);

  return (
    <div style={{ minWidth: 320 }}>
      <div style={{ background: "#ffffff", padding: 24, borderRadius: 18, boxShadow: "0 24px 80px rgba(15, 23, 42, 0.08)", border: "1px solid rgba(148, 163, 184, 0.12)" }}>
        <div style={{ marginTop: 0, color: "#475569", fontSize: 14 }}>Destination: <strong style={{ color: "#0f172a" }}>{parcel.address && parcel.address.country ? parcel.address.country : parcel.country || "-"}</strong></div>

        <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: 14, color: "#475569" }}>
            Weight: <strong style={{ color: "#0f172a" }}>{parcel.weight} kg</strong>
          </div>
          <div style={{ height: 8, background: "#e2e8f0", borderRadius: 999, marginTop: 8 }}>
            <div style={{ width: `${weightPct}%`, height: "100%", background: "#2563eb", borderRadius: 999 }} />
          </div>

          <div style={{ marginTop: 18, fontSize: 14, color: "#475569" }}>
            Value: <strong style={{ color: "#0f172a" }}>€{parcel.value}</strong>
          </div>
          <div style={{ height: 8, background: "#e2e8f0", borderRadius: 999, marginTop: 8 }}>
            <div style={{ width: `${valuePct}%`, height: "100%", background: "#ea580c", borderRadius: 999 }} />
          </div>
        </div>

        <div style={{ marginTop: 22, display: "flex", gap: 12, flexWrap: "wrap" }}>
          {needsApproval ? (
            <button
              onClick={() => {
                console.debug("Approve button clicked, decisionId:", parcel.decisionId);
                onApprove && onApprove(parcel.decisionId);
              }}
              style={{ padding: "12px 18px", borderRadius: 12, border: "none", background: "#2563eb", color: "#ffffff", fontWeight: 700, cursor: "pointer" }}
            >
              Approve insurance
            </button>
          ) : (
            <div style={{ color: status === "Approved" ? "#059669" : "#475569", fontWeight: 600, fontSize: 14 }}>
              {status === "Approved" ? "Approved" : "Not required"}
            </div>
          )}
        </div>

        {parcel.rationale && (
          <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px solid #e2e8f0", color: "#475569", fontSize: 14 }}>
            <div style={{ fontWeight: 700, color: "#0f172a" }}>Applied rules:</div>
            <div style={{ marginTop: 8, lineHeight: 1.7 }}>{parcel.rationale}</div>
          </div>
        )}

        <ul style={{ marginTop: 16, color: "#475569", fontSize: 14, lineHeight: 1.7, paddingLeft: 18 }}>
          <li>Weight ≤ 1 kg → Mail, ≤ 10 kg → Regular, &gt; 10 kg → Heavy.</li>
          <li>Value > €1000 requires insurance approval before dispatch.</li>
        </ul>
      </div>
    </div>
  );
}
