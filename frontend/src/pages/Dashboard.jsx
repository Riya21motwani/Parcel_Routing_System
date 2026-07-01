/**
 * @file Dashboard.jsx
 * @description Main page for parcel routing, uploads, filters, and details.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { fetchContainer, uploadXML, postParcel } from "../api/parcels.api";
import ParcelTable from "../components/ParcelTable/ParcelTable";
import ParcelDetails from "../components/ParcelDetails/ParcelDetails";
import UploadBox from "../components/UploadBox/UploadBox";
import ParcelForm from "../components/ParcelForm/ParcelForm";

const FILTER_OPTIONS = ["All", "Mail", "Regular", "Heavy", "Insurance"];

export default function Dashboard() {
  const [container, setContainer] = useState(null);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const hasLoadedContainer = useRef(false);

  const normalizeParcelStatus = (containerData) => {
    if (!containerData || !Array.isArray(containerData.parcels)) return containerData;

    return {
      ...containerData,
      parcels: containerData.parcels.map((parcel) => ({
        ...parcel,
        status: parcel.status || (parcel.requiresInsurance ? "Pending" : "Not required"),
      })),
    };
  };

  useEffect(() => {
    if (hasLoadedContainer.current) return;
    hasLoadedContainer.current = true;

    fetchContainer()
      .then((data) => {
        const normalized = normalizeParcelStatus(data);
        setContainer(normalized);
        setSelected(normalized.parcels?.[0] || null);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const handleSubmitParcel = (payload) => {
    return postParcel(payload)
      .then((routed) => {
        const parcel = {
          ...routed,
          status: routed.requiresInsurance ? "Pending" : "Not required",
        };
        setContainer((current) => ({ ...current, parcels: [parcel, ...(current?.parcels || [])] }));
        setSelected(parcel);
        return parcel;
      })
      .catch((error) => {
        console.error(error);
        alert(error.message || "Routing failed");
        throw error;
      });
  };

  const handleUpload = (file) => {
    if (!file) return;

    uploadXML(file)
      .then((data) => {
        const normalized = normalizeParcelStatus(data);
        setContainer(normalized);
        setSelected(normalized.parcels?.[0] || null);
      })
      .catch((error) => {
        console.error(error);
        alert(error.message || "Upload failed");
      });
  };

  const handleApproveParcel = (id) => {
    console.debug("handleApproveParcel called with id:", id);
    if (!id) return;
    setContainer((current) => {
      const parcels = current?.parcels || [];
      return {
        ...current,
        parcels: parcels.map((parcel) =>
          parcel.decisionId === id ? { ...parcel, status: "Approved" } : parcel
        ),
      };
    });

    setSelected((currentSelected) => {
      if (currentSelected?.decisionId !== id) return currentSelected;
      return {
        ...currentSelected,
        status: "Approved",
      };
    });
  };

  const filteredParcels = useMemo(() => {
    if (!container?.parcels) return [];
    return container.parcels.filter((parcel) => {
      if (filter === "All") return true;
      return parcel.departments.includes(filter);
    });
  }, [container, filter]);

  if (!container) {
    return <p>Loading...</p>;
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", padding: 24 }}>
      <div style={{ maxWidth: 1360, margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16, alignItems: "center", marginBottom: 24 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 28, color: "#0f172a" }}>Parcel Routing System</h1>
            <p style={{ margin: "8px 0 0", color: "#475569" }}>Route parcels with weight and insurance rules.</p>
          </div>
          <div style={{ padding: "10px 16px", borderRadius: 16, background: "#ffffff", border: "1px solid rgba(148, 163, 184, 0.24)", color: "#0f172a" }}>
            Container id: <strong>{container.id}</strong>
          </div>
        </div>

        <div style={{ background: "#ffffff", borderRadius: 32, padding: 24, boxShadow: "0 24px 80px rgba(15, 23, 42, 0.08)", border: "1px solid rgba(148, 163, 184, 0.12)" }}>
          <ParcelForm onSubmit={handleSubmitParcel} />
          <div style={{ marginTop: 16, color: "#475569" }}>
            Parcels with value greater than €1000 require insurance approval before dispatch.
          </div>

          <div style={{ marginTop: 24 }}>
            <UploadBox onUpload={handleUpload} />
          </div>

          <div style={{ marginTop: 24, display: "flex", flexWrap: "wrap", gap: 10 }}>
            {FILTER_OPTIONS.map((option) => (
              <button key={option} onClick={() => setFilter(option)} style={{ padding: "10px 18px", borderRadius: 999, border: filter === option ? "1px solid #2563eb" : "1px solid rgba(148, 163, 184, 0.35)", background: filter === option ? "#2563eb" : "#ffffff", color: filter === option ? "#ffffff" : "#475569", cursor: "pointer", fontWeight: 700 }}>
                {option}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginTop: 24 }}>
            <div style={{ flex: "1 1 720px", minWidth: 320 }}>
              <ParcelTable parcels={filteredParcels} onSelect={setSelected} selected={selected} />
            </div>
            <div style={{ flex: "0 0 360px", minWidth: 320 }}>
              <ParcelDetails
                parcel={selected}
                onApprove={handleApproveParcel}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
