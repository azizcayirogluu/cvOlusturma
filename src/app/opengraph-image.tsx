import { ImageResponse } from "next/og";

export const alt = "Kariyol — ücretsiz CV hazırlama ve oluşturma";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #f4f7fa 0%, #e6f4f1 55%, #eaf0f8 100%)",
          color: "#122b45",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 1030,
            height: 470,
            flexDirection: "column",
            justifyContent: "space-between",
            border: "2px solid #d5e5e6",
            borderRadius: 36,
            background: "#ffffff",
            padding: "52px 62px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                width: 58,
                height: 58,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 16,
                background: "#122b45",
                color: "#ffffff",
                fontSize: 36,
                fontWeight: 700,
              }}
            >
              K
            </div>
            <span style={{ fontSize: 30, fontWeight: 700 }}>kariyol</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                color: "#168c78",
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: 2,
              }}
            >
              KARİYERİNİZDE GÜVENLİ BİR YOL
            </div>
            <div
              style={{
                maxWidth: 850,
                fontSize: 58,
                fontWeight: 700,
                lineHeight: 1.12,
              }}
            >
              Ücretsiz CV hazırlayın. PDF olarak indirin.
            </div>
          </div>
          <div style={{ display: "flex", gap: 14, color: "#52677b", fontSize: 20 }}>
            10 profesyonel şablon <span>·</span> Hesap gerekmez <span>·</span>{" "}
            CV’niz cihazınızda
          </div>
        </div>
      </div>
    ),
    size,
  );
}
