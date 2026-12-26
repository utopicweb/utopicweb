import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Erick Paulino | Criador de sites",
  description: "Site com IA sem cara de IA",
  robots: { index: false, follow: false },
};

const WHATSAPP_URL =
  "https://wa.me/5521998052587?text=Olá%20Erick,%20vim%20pelo%20Instagram%20e%20quero%20um%20orçamento%20de%20site";
const SITE_URL = "https://utopicweb.vercel.app";

function WhatsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" width="23" height="23">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.83 9.83 0 0 0 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="23" height="23">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.9 5.7 3.9 9S14.5 18.4 12 21c-2.5-2.6-3.9-5.7-3.9-9S9.5 5.6 12 3Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function LinksPage() {
  return (
    <main
      style={{
        position: "relative",
        minHeight: "100dvh",
        display: "grid",
        placeItems: "center",
        padding: "40px 18px 32px",
        overflow: "hidden",
        background:
          "radial-gradient(110% 70% at 50% -10%, rgba(0,85,255,.55) 0%, rgba(0,85,255,0) 55%), linear-gradient(180deg, var(--deep) 0%, var(--dark) 62%)",
        color: "var(--white)",
        textAlign: "center",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "auto -30% -38% -30%",
          height: "55%",
          background:
            "radial-gradient(50% 60% at 50% 100%, rgba(0,85,255,.35), rgba(0,85,255,0) 70%)",
          pointerEvents: "none",
        }}
      />
      <section style={{ position: "relative", width: "100%", maxWidth: "430px" }} aria-label="Links de Erick Paulino">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="data:image/jpeg;base64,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"
          alt="Erick Paulino"
          width={112}
          height={112}
          style={{
            display: "block",
            width: "112px",
            height: "112px",
            borderRadius: "50%",
            objectFit: "cover",
            margin: "0 auto",
            border: "4px solid rgba(255,255,255,.85)",
            boxShadow: "0 18px 44px rgba(0,0,0,.5)",
            background: "linear-gradient(135deg, #2f7bff, var(--blue) 55%, var(--deep))",
          }}
        />
        <h1
          style={{
            margin: "20px 0 6px",
            fontSize: "clamp(1.15rem, 5.4vw, 1.45rem)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            lineHeight: 1.12,
            whiteSpace: "nowrap",
          }}
        >
          Erick Paulino | Criador de sites
        </h1>
        <p style={{ margin: 0, fontWeight: 800, fontSize: "1.02rem", color: "#73a3ff" }}>
          Site com IA sem cara de IA
        </p>
        <p
          style={{
            margin: "14px auto 0",
            maxWidth: "340px",
            fontSize: "1rem",
            fontWeight: 500,
            lineHeight: 1.45,
            color: "rgba(255,255,255,.82)",
          }}
        >
          Sites para empresas que querem vender mais, sem template pronto
        </p>

        <nav
          aria-label="Canais de atendimento"
          style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "28px" }}
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              padding: "14px 16px",
              borderRadius: "20px",
              textAlign: "left",
              background: "#fff",
              color: "#071B45",
              textDecoration: "none",
              boxShadow: "0 14px 34px rgba(0,0,0,.4)",
            }}
          >
            <span
              style={{
                flex: "none",
                width: "46px",
                height: "46px",
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                background: "var(--blue)",
                color: "#fff",
              }}
            >
              <WhatsIcon />
            </span>
            <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "1px" }}>
              <strong style={{ fontSize: "1.02rem", fontWeight: 800, lineHeight: 1.25 }}>WhatsApp direto</strong>
              <small style={{ fontSize: ".86rem", lineHeight: 1.35, color: "#4a5a75" }}>
                Pedir orçamento de site
              </small>
            </span>
            <span style={{ flex: "none", display: "grid", placeItems: "center", color: "var(--blue)" }}>
              <ArrowIcon />
            </span>
          </a>

          <a
            href={SITE_URL}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              padding: "14px 16px",
              borderRadius: "20px",
              textAlign: "left",
              background: "linear-gradient(135deg, #2f7bff, var(--blue))",
              color: "#fff",
              textDecoration: "none",
              boxShadow: "0 14px 34px rgba(0,85,255,.35)",
              border: "1px solid rgba(255,255,255,.35)",
            }}
          >
            <span
              style={{
                flex: "none",
                width: "46px",
                height: "46px",
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                background: "rgba(255,255,255,.18)",
                color: "#fff",
              }}
            >
              <GlobeIcon />
            </span>
            <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "1px" }}>
              <strong style={{ fontSize: "1.02rem", fontWeight: 800, lineHeight: 1.25 }}>Meu site</strong>
              <small style={{ fontSize: ".86rem", lineHeight: 1.35, color: "rgba(255,255,255,.85)" }}>
                Projetos, serviços e orçamento
              </small>
            </span>
            <span style={{ flex: "none", display: "grid", placeItems: "center" }}>
              <ArrowIcon />
            </span>
          </a>
        </nav>

        <p
          style={{
            margin: "26px 0 0",
            fontSize: ".85rem",
            fontWeight: 700,
            letterSpacing: ".04em",
            color: "rgba(255,255,255,.65)",
          }}
        >
          @utopicweb
        </p>
      </section>
    </main>
  );
}
