import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery-grid";

export const metadata: Metadata = {
  title: "Thư viện ảnh",
  description:
    "Thư viện ảnh mẫu nails với bộ lọc theo simple, luxury, acrylic, gel, nail art, bridal và seasonal."
};

export default function GalleryPage() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <div className="container narrow">
          <span className="eyebrow">Gallery</span>
          <h1>Bộ sưu tập mẫu nails để khách dễ chọn phong cách</h1>
          <p>
            Gallery có bộ lọc theo loại và hỗ trợ xem ảnh lớn bằng cửa sổ overlay
            ngay trên trang.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <GalleryGrid />
        </div>
      </section>
    </div>
  );
}
