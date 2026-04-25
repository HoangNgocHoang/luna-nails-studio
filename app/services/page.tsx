import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { serviceGroups } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Dịch vụ",
  description:
    "Danh sách dịch vụ của Luna Nails Studio gồm manicure, pedicure, gel polish, acrylic nails, nail art, spa treatment và waxing."
};

export default function ServicesPage() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <div className="container narrow">
          <span className="eyebrow">Bảng dịch vụ</span>
          <h1>Dịch vụ rõ ràng, giá minh bạch, dễ chọn theo nhu cầu</h1>
          <p>
            Tất cả nội dung dưới đây đang là dữ liệu mẫu bằng tiếng Việt và có
            thể thay đổi nhanh trong một file duy nhất.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Các nhóm dịch vụ"
            title="Từ chăm sóc cơ bản đến các thiết kế nổi bật"
            description="Mỗi dịch vụ đều có mô tả ngắn, giá và thời gian thực hiện để khách dễ lựa chọn."
          />
          <div className="service-group-stack">
            {serviceGroups.map((group) => (
              <section key={group.group} className="service-group-card">
                <div className="service-group-header">
                  <div>
                    <span className="eyebrow">{group.subtitle}</span>
                    <h2>{group.group}</h2>
                  </div>
                  <p>{group.description}</p>
                </div>
                <div className="service-table">
                  {group.items.map((item) => (
                    <article key={item.name} className="service-row">
                      <div>
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                      </div>
                      <div className="service-meta">
                        <strong>{item.price}</strong>
                        <span>{item.duration}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
