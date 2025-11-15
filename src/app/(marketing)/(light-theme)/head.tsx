export default function Head() {
  return (
    <>
      {/* Hint browsers we only support light here; also disables Chrome auto-dark */}
      <meta name="color-scheme" content="light" />
      {/* iOS Safari legacy hint */}
      <meta name="supported-color-schemes" content="light" />
      {/* Set browser UI color to light */}
      <meta name="theme-color" content="#ffffff" />
      {/* Hard override our CSS variables + body for these routes */}
      <style>{`
        html { color-scheme: light !important; }
        :root { --background: #ffffff !important; --foreground: #171717 !important; }
        @media (prefers-color-scheme: dark) {
          :root { --background: #ffffff !important; --foreground: #171717 !important; }
        }
        html, body { background-color: #ffffff !important; color: #171717 !important; }
      `}</style>
    </>
  );
}

