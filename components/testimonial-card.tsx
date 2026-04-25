import type { ReviewItem } from "@/lib/site-data";

export function TestimonialCard({ review }: { review: ReviewItem }) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-top">
        <div>
          <span className="eyebrow">Khách hàng</span>
          <h3>{review.name}</h3>
        </div>
        <strong className="review-stars">{"★".repeat(review.stars)}</strong>
      </div>
      <p>{review.content}</p>
    </article>
  );
}
