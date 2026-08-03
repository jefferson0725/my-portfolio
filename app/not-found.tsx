// Required for the root not-found page when no locale is matched.
export default function NotFound() {
  return (
    <html>
      <body style={{ background: "#0d1117", color: "#e6edf3", fontFamily: "monospace", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", margin: 0 }}>
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "#39d353", marginBottom: "0.5rem", fontSize: "0.875rem" }}>$ cat /error</p>
          <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>404</h1>
          <p style={{ color: "#8b949e" }}>Página no encontrada / Page not found</p>
          <a href="/" style={{ color: "#56d4dd", marginTop: "1rem", display: "inline-block" }}>
            $ cd ~
          </a>
        </div>
      </body>
    </html>
  );
}
