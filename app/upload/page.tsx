"use client";

import { useState } from "react";
import Link from "next/link";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState("");

  const uploadFile = async () => {
    console.log("UPLOAD CLICKED");

    if (!file) {
      alert("Please select a file first");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      console.log("SERVER RESPONSE:", data);

      if (data.url || data.secure_url) {
        setUploadedUrl(data.url || data.secure_url);
        alert("Upload Successful!");
      } else {
        alert("Upload failed - no URL returned");
      }
    } catch (error) {
      console.error("UPLOAD ERROR:", error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#111827",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
        padding: "20px",
      }}
    >
      <div style={{ textAlign: "center", width: "100%", maxWidth: "500px" }}>
        
        <h1>📤 Upload Files</h1>

        <br />

        {/* FILE INPUT */}
        <input
          type="file"
          onChange={(e) => {
            const selected = e.target.files?.[0] || null;
            setFile(selected);
            console.log("FILE SELECTED:", selected);
          }}
        />

        <br /><br />

        {/* UPLOAD BUTTON */}
        <button
          onClick={uploadFile}
          disabled={loading}
          style={{
            backgroundColor: loading ? "#6b7280" : "#2563eb",
            color: "white",
            padding: "14px 40px",
            border: "none",
            borderRadius: "12px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          {loading ? "Uploading..." : "🚀 Upload"}
        </button>

        <br /><br />

        {/* RESULT */}
        {uploadedUrl && (
          <div>
            <p>✅ Uploaded Successfully:</p>
            <a
              href={uploadedUrl}
              target="_blank"
              style={{ color: "#38bdf8" }}
            >
              Open File
            </a>
          </div>
        )}

        <br /><br />

        <Link href="/">
          <button
            style={{
              backgroundColor: "#374151",
              color: "white",
              padding: "10px 25px",
              border: "none",
              borderRadius: "10px",
            }}
          >
            ⬅ Back
          </button>
        </Link>
      </div>
    </main>
  );
}