// ----------------------------------------------
// 🌐 API BASE URLs
// ----------------------------------------------
const NGROK_BASE = "https://15e752d1a43e.ngrok-free.app/api";
const LOCAL_BASE = "http://localhost:4000/api";

// ----------------------------------------------
// 🔍 Decide which base URL to use
// ----------------------------------------------
function getApiBase(path) {
  // ONLY GST VERIFY should hit NGROK
  if (path.startsWith("/gst/verify")) {
    console.log("➡️ Using NGROK for GST Verify");
    return NGROK_BASE;
  }

  // Everything else → localhost
  console.log("➡️ Using LOCALHOST for", path);
  return LOCAL_BASE;
}

// ----------------------------------------------
// 🔄 Universal Request Function
// ----------------------------------------------
async function request(path, { method = "GET", body } = {}) {
  const token = localStorage.getItem("token");
  const API_BASE = getApiBase(path);

  const res = await fetch(API_BASE + path, {
    method,
    // credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` })
    },
    body: body ? JSON.stringify(body) : undefined
  });

  const text = await res.text();

  // Handle accidental HTML return from ngrok
  if (text.startsWith("<!DOCTYPE")) {
    console.error("❌ Received HTML instead of JSON");
    throw new Error("Server returned HTML instead of JSON. Ngrok warning page.");
  }

  let json;
  try {
    json = JSON.parse(text);
  } catch (err) {
    console.error("❌ JSON parse error:", err, text);
    throw new Error("Invalid JSON response from server");
  }

  if (!res.ok) {
    throw new Error(json.message || "Request failed");
  }

  return json;
}


export default { request };
