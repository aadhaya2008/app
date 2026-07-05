import Link from "next/link";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#111827",
        color: "white",
        fontFamily: "Arial",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: "42px", marginBottom: "20px" }}>
          🎬 My Editing Service
        </h1>

        <p style={{ fontSize: "18px", marginBottom: "40px" }}>
          Upload your photos or videos along with the reference you want.
        </p>

        <Link href="/upload">
          <button
            style={{
              padding: "15px 35px",
              fontSize: "18px",
              margin: "10px",
              cursor: "pointer",
              borderRadius: "10px",
              border: "none",
            }}
          >
            📤 Upload Photos & Videos
          </button>
        </Link>

        <br />

        <Link href="/download">
          <button
            style={{
              padding: "15px 35px",
              fontSize: "18px",
              margin: "10px",
              cursor: "pointer",
              borderRadius: "10px",
              border: "none",
            }}
          >
            📥 Download Edited Photos & Videos
          </button>
        </Link>
      </div>
    </main>
  );
}