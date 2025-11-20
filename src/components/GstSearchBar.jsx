import React, { useState } from "react";
import Button from "./ui/Button";
import Input from "./ui/Input";
import api from "../services/api";

export default function GstSearchBar({ onResult }) {
  const [gstin, setGstin] = useState("");
  const [loading, setLoading] = useState(false);

  const search = async () => {
    if (!gstin.trim()) return alert("Enter GSTIN");

    setLoading(true);

    try {
      const result = await api.request("/gst/verify?gstin=" + gstin, {
        method: "POST"
      });

      onResult(result);
    } catch (err) {
      alert(err.message);
    }

    setLoading(false);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow flex gap-3">
      <Input
        placeholder="Enter GSTIN (e.g., 29AAICT1443M1ZX)"
        value={gstin}
        onChange={(e) => setGstin(e.target.value)}
        className="flex-1"
      />

      <Button variant="primary" onClick={search} disabled={loading}>
        {loading ? "Verifying..." : "Verify GST"}
      </Button>
    </div>
  );
}
