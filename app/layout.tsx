import type { Metadata } from "next";
import { Noto_Sans_JP, IBM_Plex_Mono, Cormorant } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "500"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "KISHINO MASASHI | AI導入設計コンサル / フルスタックAIエンジニア",
  description:
    "事業の現場を知る設計者が、AI導入設計から実装・運用定着までを一気通貫で。生成AI活用・業務自動化・SaaS開発を、要件定義から成果まで伴走します。",
  openGraph: {
    title: "KISHINO MASASHI | AI導入設計コンサル / フルスタックAIエンジニア",
    description:
      "AI導入設計から実装・運用定着まで、一気通貫で事業の仕組みをつくります。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${notoSansJP.variable} ${ibmPlexMono.variable} ${cormorant.variable} antialiased`}
        style={{ fontFamily: "var(--jp)" }}
      >
        {children}
      </body>
    </html>
  );
}
