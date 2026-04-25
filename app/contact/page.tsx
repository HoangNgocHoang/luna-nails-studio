import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { siteContact, socialLinks } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Liên hệ",
  description:
    "Thông tin liên hệ của Luna Nails Studio gồm địa chỉ, điện thoại, email, giờ mở cửa, bản đồ và mạng xã hội."
};

export default function ContactPage() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <div className="container narrow">
          <span className="eyebrow">Liên hệ</span>
          <h1>Luôn sẵn sàng tư vấn và giữ chỗ cho bạn</h1>
          <p>
            Khu vực này đã có đầy đủ thông tin liên hệ mẫu, giờ mở cửa, mạng xã
            hội và Google Maps embed.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split-layout contact-layout">
          <div className="content-block">
            <SectionHeading
              eyebrow="Thông tin tiệm"
              title="Liên hệ nhanh"
              description="Bạn chỉ cần thay lại địa chỉ, link mạng xã hội hoặc giờ hoạt động nếu cần."
              align="left"
            />
            <div className="contact-detail-stack">
              <article className="contact-detail-card">
                <h3>Địa chỉ</h3>
                <p>{siteContact.address}</p>
              </article>
              <article className="contact-detail-card">
                <h3>Điện thoại</h3>
                <p>{siteContact.phone}</p>
              </article>
              <article className="contact-detail-card">
                <h3>Email</h3>
                <p>{siteContact.email}</p>
              </article>
              <article className="contact-detail-card">
                <h3>Giờ mở cửa</h3>
                <p>{siteContact.hours}</p>
              </article>
            </div>
            <div className="social-link-row">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="social-chip"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="map-card">
            <SectionHeading
              eyebrow="Bản đồ"
              title="Tìm đường dễ dàng"
              description="Embed này dùng địa chỉ mẫu và có thể thay bằng địa chỉ thật của tiệm."
              align="left"
            />
            <div className="map-frame">
              <iframe
                title="Google Maps Luna Nails Studio"
                src="https://www.google.com/maps?q=Nguyen%20Hue%20District%201%20Ho%20Chi%20Minh%20City&z=15&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
