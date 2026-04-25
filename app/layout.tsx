import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { siteContact } from "@/lib/site-data";

export const metadata: Metadata = {
  metadataBase: new URL("https://luna-nails-studio.vercel.app"),
  title: {
    default: "Luna Nails Studio",
    template: "%s | Luna Nails Studio"
  },
  description:
    "Website mẫu cho tiệm nails Luna Nails Studio với giao diện sang trọng, hiện đại, hỗ trợ đặt lịch và giới thiệu dịch vụ.",
  keywords: [
    "Luna Nails Studio",
    "tiệm nails",
    "nail salon",
    "spa nails",
    "đặt lịch nails",
    "nail art"
  ],
  openGraph: {
    title: "Luna Nails Studio",
    description:
      "Không gian nails thư giãn, dịch vụ chỉn chu và thiết kế móng tinh tế cho mọi phong cách.",
    url: "https://luna-nails-studio.vercel.app",
    siteName: "Luna Nails Studio",
    locale: "vi_VN",
    type: "website"
  },
  alternates: {
    canonical: "/"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>
        <Header />
        <main>{children}</main>
        <Footer contact={siteContact} />
      </body>
    </html>
  );
}
