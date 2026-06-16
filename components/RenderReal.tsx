import Image from "next/image";

interface RenderRealProps {
  renderSrc?: string;
  realSrc?: string;
  slug?: string;
  aspectRatio?: string;
  dark?: boolean;
}

export default function RenderReal({
  renderSrc,
  realSrc,
  slug,
  aspectRatio = "4/3",
  dark = false,
}: RenderRealProps) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
      {/* Render / Diseño */}
      <figure style={{ flex: "1 1 260px", minWidth: 0, margin: 0 }}>
        <div
          style={{
            position: "relative",
            aspectRatio,
            borderRadius: 13,
            overflow: "hidden",
            border: "1.5px solid var(--accent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          className={dark ? "ph-dark-coral" : "ph-coral"}
        >
          {renderSrc ? (
            <Image src={renderSrc} alt="Render 3D" fill style={{ objectFit: "cover" }} />
          ) : (
            <span
              style={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: 12,
                color: "var(--accent)",
                opacity: 0.85,
              }}
            >
              {slug ? `render · ${slug}` : "render 3D"}
            </span>
          )}
          <span
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              background: "var(--accent)",
              color: "#fff",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.08em",
              padding: "4px 11px",
              borderRadius: 999,
            }}
          >
            DISEÑO
          </span>
        </div>
      </figure>

      {/* Real */}
      <figure style={{ flex: "1 1 260px", minWidth: 0, margin: 0 }}>
        <div
          style={{
            position: "relative",
            aspectRatio,
            borderRadius: 13,
            overflow: "hidden",
            border: dark ? "1.5px solid #4a4d50" : "1.5px dashed var(--line2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          className={dark ? "ph-dark-gray" : "ph-gray"}
        >
          {realSrc ? (
            <Image src={realSrc} alt="Resultado real" fill style={{ objectFit: "cover" }} />
          ) : (
            <span
              style={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: 12,
                color: dark ? "#9da0a3" : "var(--muted2)",
                textAlign: "center",
                padding: "0 16px",
              }}
            >
              próximamente:
              <br />
              foto de la instalación
            </span>
          )}
          <span
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              background: "#5E6063",
              color: "#fff",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.08em",
              padding: "4px 11px",
              borderRadius: 999,
            }}
          >
            RESULTADO REAL
          </span>
        </div>
      </figure>
    </div>
  );
}
