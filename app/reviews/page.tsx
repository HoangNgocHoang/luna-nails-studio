import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { TestimonialCard } from "@/components/testimonial-card";
import { reviews } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Đánh giá khách hàng",
  description:
    "Trang đánh giá khách hàng với tên, số sao và nội dung review cho Luna Nails Studio."
};

export default function ReviewsPage() {
  return (
    <div className="page-shell">
      <section className="page-hero page-hero-soft">
        <div className="container narrow">
          <span className="eyebrow">Reviews</span>
          <h1>Những phản hồi tích cực giúp khách mới yên tâm hơn khi đặt lịch</h1>
          <p>
            Bạn có thể dùng khu vực này để hiển thị review từ Google, Facebook
            hoặc phản hồi thực tế từ khách hàng quen.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Đánh giá nổi bật"
            title="Nội dung mẫu đã sẵn sàng để thay bằng review thật"
            description="Mỗi thẻ review gồm tên khách, số sao và nội dung đánh giá ngắn gọn."
          />
          <div className="card-grid three-columns">
            {reviews.map((review) => (
              <TestimonialCard key={review.name} review={review} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
