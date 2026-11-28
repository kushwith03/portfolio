import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "R Khushwith Kumar – Software Engineer Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  const skills = ["Java", "Spring Boot", "PostgreSQL", "Node.js", "Next.js", "Azure DevOps"];

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: "#0B0C0E",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Top emerald accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 5,
            background: "linear-gradient(90deg, #059669, #34d399)",
          }}
        />

        {/* Top section: status badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "#18231d",
              border: "1px solid #059669",
              borderRadius: 8,
              padding: "8px 16px",
              color: "#34d399",
              fontSize: 18,
              fontFamily: "monospace",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "#10b981",
              }}
            />
            Standard Chartered • Digital Banking • Bengaluru, India
          </div>
        </div>

        {/* Middle: name + role */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              color: "#f4f4f5",
              letterSpacing: "-2px",
              lineHeight: 1.05,
            }}
          >
            R Khushwith Kumar
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 400,
              color: "#059669",
              letterSpacing: "-0.5px",
            }}
          >
            Software Engineer · Java & Spring Boot · Full Stack
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#71717a",
              marginTop: 4,
            }}
          >
            277+ LeetCode DSA in Java • Azure DevOps & AWS • RNSIT 8.57 CGPA
          </div>
        </div>

        {/* Bottom: skill pills + URL */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {skills.map((skill) => (
              <div
                key={skill}
                style={{
                  background: "#18231d",
                  border: "1.5px solid #059669",
                  borderRadius: 8,
                  padding: "8px 18px",
                  color: "#34d399",
                  fontSize: 18,
                  fontFamily: "monospace",
                }}
              >
                {skill}
              </div>
            ))}
          </div>

          {/* URL */}
          <div
            style={{
              color: "#52525b",
              fontSize: 18,
              fontFamily: "monospace",
              flexShrink: 0,
              marginLeft: 24,
            }}
          >
            rkhushwith-portfolio.vercel.app
          </div>
        </div>

        {/* Bottom right decorative dots */}
        <div
          style={{
            position: "absolute",
            bottom: 48,
            right: 72,
            display: "flex",
            gap: 8,
            alignItems: "center",
          }}
        >
          <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#059669", opacity: 0.9 }} />
          <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#059669", opacity: 0.5 }} />
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#059669", opacity: 0.3 }} />
        </div>
      </div>
    ),
    { ...size }
  );
}
