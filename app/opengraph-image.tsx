import { ImageResponse } from "next/og";

export const alt = "Denuar Ramos · Científico de datos y ML Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f6f5f1",
          color: "#1a1916",
        }}
      >
        <div style={{ fontSize: 28, color: "#6b675e" }}>Denuar Andrés Ramos Lezama · Bogotá</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 68, lineHeight: 1.08 }}>
          <span>Agentes de IA y modelos</span>
          <span>que llegan a producción,</span>
          <span style={{ color: "#a84c08" }}>y que se miden.</span>
        </div>
        <div style={{ display: "flex", gap: 48, fontSize: 28 }}>
          <span style={{ color: "#2f7a4b" }}>RAG 43% → 91%</span>
          <span>ROC-AUC 0.90</span>
          <span>150–300 ms</span>
        </div>
      </div>
    ),
    size,
  );
}
