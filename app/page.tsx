import Link from "next/link";
import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { TestimonialCard } from "@/components/testimonial-card";
import {
  featuredServices,
  galleryItems,
  homeHighlights,
  quickFacts,
  reviews,
  siteContact
} from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy fade-in-up">
            <span className="eyebrow">Luxury nail care in every detail</span>
            <h1>Luna Nails Studio</h1>
            <p>
              Không gian nails hiện đại, nữ tính và thư giãn dành cho những buổi
              làm đẹp thật trọn vẹn. Chúng tôi chăm chút từ kỹ thuật, vệ sinh đến
              trải nghiệm để mỗi lần ghé tiệm đều là một lần bạn muốn quay lại.
            </p>
            <div className="hero-actions">
              <Link href="/booking" className="button button-primary">
                Đặt lịch ngay
              </Link>
              <Link href="/services" className="button button-secondary">
                Xem dịch vụ
              </Link>
            </div>
            <div className="quick-facts">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="quick-fact-card">
                  <strong>{fact.value}</strong>
                  <span>{fact.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual fade-in-up delay-1">
            <div className="hero-image-card hero-image-main">
              <Image
                src="/images/hero-main.svg"
                alt="Mẫu minh họa dịch vụ nails sang trọng"
                width={900}
                height={1100}
              />
            </div>
            <div className="hero-image-card hero-image-accent">
              <Image
                src="/images/hero-accent.svg"
                alt="Minh họa chăm sóc móng và spa"
                width={520}
                height={660}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Điểm nhấn"
            title="Dịch vụ nổi bật được khách yêu thích"
            description="Các gói dịch vụ được thiết kế để vừa đẹp thẩm mỹ, vừa êm ái và tiết kiệm thời gian."
          />
          <div className="card-grid three-columns">
            {featuredServices.map((service) => (
              <ServiceCard key={service.name} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeading
            eyebrow="Vì sao chọn Luna"
            title="Một trải nghiệm làm đẹp nhẹ nhàng nhưng chỉn chu"
            description="Mọi chi tiết tại tiệm đều hướng tới cảm giác thoải mái, an tâm và tinh tế."
          />
          <div className="highlight-grid">
            {homeHighlights.map((item) => (
              <article key={item.title} className="highlight-card">
                <span className="highlight-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Thư viện mẫu"
            title="Một vài phong cách nails tiêu biểu"
            description="Ảnh mẫu đang dùng placeholder để bạn dễ thay bằng ảnh thật sau này."
          />
          <div className="gallery-preview-grid">
            {galleryItems.slice(0, 6).map((item) => (
              <article key={item.id} className="gallery-preview-card">
                <Image src={item.image} alt={item.title} width={800} height={980} />
                <div className="gallery-preview-overlay">
                  <span>{item.categoryLabel}</span>
                  <h3>{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
          <div className="section-action">
            <Link href="/gallery" className="button button-secondary">
              Xem toàn bộ thư viện
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeading
            eyebrow="Khách hàng nói gì"
            title="Đánh giá chân thực từ những lượt ghé tiệm"
            description="Những chia sẻ mẫu để bạn có thể thay bằng review thật từ Facebook, Google hoặc tin nhắn khách hàng."
          />
          <div className="card-grid three-columns">
            {reviews.slice(0, 3).map((review) => (
              <TestimonialCard key={review.name} review={review} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-banner">
          <div>
            <span className="eyebrow">Liên hệ nhanh</span>
            <h2>Đặt lịch để giữ khung giờ đẹp cho bạn</h2>
            <p>
              {siteContact.address} · {siteContact.phone} · {siteContact.email}
            </p>
          </div>
          <Link href="/contact" className="button button-primary">
            Xem thông tin liên hệ
          </Link>
        </div>
      </section>
    </>
  );
}
