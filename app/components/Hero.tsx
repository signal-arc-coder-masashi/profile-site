"use client";

export default function Hero() {
  return (
    <section
      className="relative flex items-center overflow-hidden"
      style={{
        background: `
          radial-gradient(900px 500px at 80% -5%, rgba(22,102,190,.09), transparent 60%),
          radial-gradient(600px 400px at -5% 90%, rgba(10,155,136,.06), transparent 55%),
          var(--bg)
        `,
      }}
    >
      {/* Grid lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(22,102,190,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(22,102,190,.04) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative sa-wrap pt-28 pb-32 md:pt-36 md:pb-44 grid md:grid-cols-12 gap-12 md:gap-8 items-center w-full">
        {/* Left: テキスト */}
        <div className="md:col-span-7">
          {/* Eyebrow */}
          <div className="sec-eyebrow mb-6" style={{ marginBottom: 24 }}>
            AI Consultant / Full-stack AI Engineer
          </div>

          <h1
            style={{
              fontFamily: "var(--jp)",
              fontWeight: 900,
              fontSize: "clamp(2.8rem, 5.5vw, 4.2rem)",
              letterSpacing: "-.02em",
              color: "var(--ink)",
              lineHeight: 1.12,
              marginBottom: "0.5rem",
            }}
          >
            KISHINO
            <br />
            <span style={{ color: "var(--brand)" }}>MASASHI</span>
          </h1>

          <p
            style={{
              fontSize: ".78rem",
              color: "var(--muted)",
              fontFamily: "var(--mono)",
              letterSpacing: ".2em",
              textTransform: "uppercase",
              marginBottom: "2rem",
            }}
          >
            AI導入設計 ・ 業務自動化 ・ SaaS開発
          </p>

          <div
            style={{
              width: 48,
              height: 2,
              background: "linear-gradient(90deg, var(--brand), var(--teal))",
              borderRadius: 999,
              marginBottom: "2rem",
            }}
          />

          <p
            style={{
              fontSize: "clamp(1rem, 2vw, 1.25rem)",
              fontWeight: 500,
              color: "var(--ink-s)",
              lineHeight: 1.7,
              marginBottom: "0.5rem",
            }}
          >
            AI導入設計から実装・運用定着まで、
          </p>
          <p
            style={{
              fontSize: "clamp(1rem, 2vw, 1.25rem)",
              fontWeight: 500,
              color: "var(--ink-s)",
              lineHeight: 1.7,
              marginBottom: "1.5rem",
            }}
          >
            一気通貫で事業の仕組みをつくります。
          </p>

          <p
            style={{
              fontSize: ".88rem",
              color: "var(--muted)",
              lineHeight: 1.85,
              maxWidth: 420,
              marginBottom: "2.5rem",
            }}
          >
            15年以上の事業経験と300名を超える経営者との対話を土台に、
            生成AI・業務自動化・SaaS開発を「事業成果」に接続します。
            屋号「Signal Arc」として、要件定義から実装・運用までを一貫して担います。
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#works"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                background: "var(--brand)",
                color: "#fff",
                fontSize: ".88rem",
                fontWeight: 700,
                padding: "13px 28px",
                borderRadius: 8,
                textDecoration: "none",
                border: "2px solid var(--brand)",
                boxShadow: "0 4px 14px rgba(22,102,190,.28)",
                transition: "background .2s, transform .2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--brand-d)";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "var(--brand)";
                e.currentTarget.style.transform = "none";
              }}
            >
              制作実績を見る
            </a>
            <a
              href="#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--brand)",
                fontSize: ".88rem",
                fontWeight: 700,
                padding: "13px 28px",
                borderRadius: 8,
                textDecoration: "none",
                border: "2px solid var(--brand-l)",
                background: "transparent",
                transition: "border-color .2s, background .2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--brand)";
                e.currentTarget.style.background = "var(--brand-s)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--brand-l)";
                e.currentTarget.style.background = "transparent";
              }}
            >
              お問い合わせ
            </a>
          </div>
        </div>

        {/* Right: ビジュアル（生成画像）＋ Signal Craft 案内 */}
        <div className="relative md:col-span-5">
          <div
            style={{
              borderRadius: 24,
              overflow: "hidden",
              border: "1px solid var(--brand-l)",
              boxShadow: "var(--shadow-lift)",
              background: "var(--surface)",
            }}
          >
            <img
              src="/images/sa/hero_pf.webp"
              alt="ノートPCのダッシュボードから業務の流れがつながっていく様子を表したイメージ"
              width={1536}
              height={1024}
              style={{ display: "block", width: "100%", height: "auto" }}
              fetchPriority="high"
            />
          </div>
          <a
            href="https://www.signal-craft.net"
            target="_blank"
            rel="noopener noreferrer"
            className="sa-float"
            style={{
              position: "absolute",
              bottom: -24,
              display: "flex",
              alignItems: "center",
              gap: 12,
              background: "var(--surface)",
              border: "1px solid var(--brand-l)",
              borderRadius: 14,
              padding: "14px 18px",
              boxShadow: "var(--shadow-lift)",
              textDecoration: "none",
              maxWidth: 300,
            }}
          >
            <span style={{ width: 10, height: 10, borderRadius: 999, background: "var(--teal)", boxShadow: "0 0 0 4px var(--teal-s)", flexShrink: 0 }} />
            <span>
              <span style={{ display: "block", fontSize: ".85rem", fontWeight: 900, color: "var(--ink)" }}>Signal Craft（自社SaaS）</span>
              <span style={{ display: "block", fontSize: ".72rem", color: "var(--muted)", marginTop: 2 }}>AIがあなたの声を学ぶコンテンツ生成</span>
            </span>
          </a>
        </div>
      </div>

    </section>
  );
}
