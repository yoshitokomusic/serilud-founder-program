import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SERILUD TOKYO Founder Program",
  description:
    "空気を整え、AIで作り、仲間と磨き、港区から発信する。事業が動き出す実験型ワークラウンジのFounder Program募集ページです。",
  openGraph: {
    title: "SERILUD TOKYO Founder Program",
    description:
      "事業が動き出す実験型ワークラウンジを、立ち上げ期から一緒につくるFounderを募集します。",
    siteName: "SERILUD TOKYO",
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SERILUD TOKYO Founder Program",
    description:
      "空気を整え、AIで作り、仲間と磨き、港区から発信する。Founder募集ページです。",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
