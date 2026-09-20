export default function Footer({ showRecruitLink = true }: { showRecruitLink?: boolean }) {
  return (
    <footer style={{ background: "var(--ink)", padding: "40px 0 52px" }}>
      {showRecruitLink && (
        <div className="max-w-6xl mx-auto px-6 mb-6 flex justify-center">
          <a
            href="/recruit"
            style={{
              fontFamily: "var(--mono)",
              fontSize: ".6rem",
              letterSpacing: ".14em",
              textTransform: "uppercase",
              color: "var(--brand-b)",
              textDecoration: "none",
              border: "1px solid rgba(255,255,255,.16)",
              borderRadius: 999,
              padding: "6px 16px",
            }}
          >
            採用担当者の方へ（職務経歴・スキル）→
          </a>
        </div>
      )}
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p
          style={{
            fontFamily: "var(--display)",
            fontWeight: 500,
            fontSize: "1.1rem",
            letterSpacing: ".06em",
            color: "rgba(255,255,255,.5)",
          }}
        >
          Kishino Masashi
        </p>
        <p
          style={{
            fontFamily: "var(--mono)",
            fontSize: ".54rem",
            letterSpacing: ".14em",
            color: "rgba(255,255,255,.3)",
            textTransform: "uppercase",
            textAlign: "center",
          }}
        >
          AI Consultant / Full-stack AI Engineer
        </p>
        <p
          style={{
            fontFamily: "var(--mono)",
            fontSize: ".54rem",
            letterSpacing: ".08em",
            color: "rgba(255,255,255,.3)",
          }}
        >
          &copy; {new Date().getFullYear()} Kishino Masashi. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
