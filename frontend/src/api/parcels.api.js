/**
 * @file parcels.api.js
 * @description Encapsulates frontend API calls for parcel routing operations.
 */
const API_BASE = "http://localhost:8000";

export async function fetchContainer() {
  const response = await fetch(`${API_BASE}/api/container`);
  if (!response.ok) {
    throw new Error("Failed to fetch container");
  }
  return response.json();
}

export async function uploadXML(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE}/api/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Upload failed (${response.status}): ${text}`);
  }

  return response.json();
}

export async function postParcel(parcel) {
  const response = await fetch(`${API_BASE}/api/parcel`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(parcel),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Post parcel failed (${response.status}): ${text}`);
  }

  return response.json();
}
