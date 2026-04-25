import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { strengths, teamValues } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description:
    "Giới thiệu về Luna Nails Studio, phong cách phục vụ chuyên nghiệp, sạch sẽ và thư giãn."
};

export default function AboutPage() {
  return (
    <div className="page-shell">
      <section className="page-hero page-hero-soft">
        <div className="container narrow">
          <span className="eyebrow">Về chúng tôi</span>
          <h1>Không chỉ là làm móng, mà là một khoảng thời gian bạn được chăm sóc</h1>
          <p>
            Luna Nails Studio được xây dựng với mong muốn tạo nên một tiệm nails
            thanh lịch, gọn gàng và dễ chịu, nơi khách hàng có thể thư giãn thật
            sự trong lúc làm đẹp.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split-layout">
          <div className="content-block">
            <SectionHeading
              eyebrow="Câu chuyện thương hiệu"
              title="Luna theo đuổi vẻ đẹp mềm mại, tinh tế và hiện đại"
              description="Từng dịch vụ được xây dựng để phù hợp cả nhu cầu chăm sóc thường xuyên lẫn những dịp đặc biệt."
              align="left"
            />
            <p>
              Chúng tôi tin rằng một bộ móng đẹp không chỉ nằm ở màu sơn hay họa
              tiết, mà còn ở cảm giác sạch sẽ, bền, gọn và phù hợp với phong cách
              sống của từng khách hàng. Vì vậy, đội ngũ Luna luôn ưu tiên tư vấn
              kỹ, thực hiện cẩn thận và đảm bảo quy trình vệ sinh minh bạch.
            </p>
            <p>
              Dù bạn yêu thích phong cách tự nhiên, sang trọng hay nổi bật, Luna
              Nails Studio đều hướng tới trải nghiệm nhẹ nhàng, lịch sự và thoải
              mái từ lúc bước vào tiệm đến khi hoàn thiện dịch vụ.
            </p>
          </div>
          <div className="image-panel">
            <Image
              src="/images/about-studio.svg"
              alt="Không gian studio nails"
              width={900}
              height={900}
            />
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeading
            eyebrow="Phong cách phục vụ"
            title="Chuyên nghiệp, sạch sẽ, thư giãn"
            description="Ba yếu tố cốt lõi giúp khách hàng luôn cảm thấy an tâm khi lựa chọn Luna."
          />
          <div className="card-grid three-columns">
            {teamValues.map((item) => (
              <article key={item.title} className="info-card">
                <span className="info-card-icon">{item.icon}</span>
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
            eyebrow="Điểm mạnh"
            title="Những lý do khách hàng quay lại nhiều lần"
            description="Bạn có thể thay đổi nội dung này rất dễ trong file dữ liệu trung tâm của dự án."
          />
          <div className="strength-list">
            {strengths.map((strength) => (
              <article key={strength.title} className="strength-item">
                <h3>{strength.title}</h3>
                <p>{strength.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
