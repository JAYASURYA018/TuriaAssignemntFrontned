// src/api/client.js   (or wherever you keep it)

const BASE_URL = "https://a9cd8e2a1151.ngrok-free.app ";

// Critical: always send credentials so the session cookie is attached
const defaultFetchOptions = {
  // credentials: "include",
   // This is what fixes auth + eliminates the CORS wildcard error
  headers: {
    "Content-Type": "application/json",
  },
};

export async function saveClient(clientData) {
  console.log("[frontend] saveClient called:", clientData);

  try {
    const res = await fetch(`${BASE_URL}/api/clients`, {
      method: "POST",
      ...defaultFetchOptions,
      body: JSON.stringify(clientData),
    });

    const data = await res.json();
    console.log("[frontend] saveClient response:", data);

    // Always return the backend response (your backend already sends { success: true/false })
    return data;
  } catch (err) {
    console.error("API Error: Failed to fetch (CORS/Network)", err);
    return { success: false, message: "Failed to connect to server" };
  }
}
