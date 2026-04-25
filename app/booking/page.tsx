import type { Metadata } from "next";
import { BookingForm } from "@/components/booking-form";
import { SectionHeading } from "@/components/section-heading";
import { allServicesFlat } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Đặt lịch",
  description:
    "Form đặt lịch dịch vụ tại Luna Nails Studio với thông tin họ tên, liên hệ, dịch vụ và thời gian mong muốn."
};

export default function BookingPage() {
  return (
    <div className="page-shell">
      <section className="page-hero page-hero-soft">
        <div className="container narrow">
          <span className="eyebrow">Đặt lịch</span>
          <h1>Giữ chỗ nhanh cho khung giờ bạn mong muốn</h1>
          <p>
            Form hiện đang xử lý ở giao diện để hiển thị thông báo thành công.
            Dự án đã được tổ chức sẵn để bạn dễ kết nối email hoặc database sau
            này.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split-layout">
          <div className="content-block">
            <SectionHeading
              eyebrow="Quy trình"
              title="Chỉ mất chưa đến một phút để gửi yêu cầu"
              description="Sau khi gửi, bạn có thể cấu hình bước tiếp theo là email xác nhận, lưu database hoặc đồng bộ với Google Calendar."
              align="left"
            />
            <div className="booking-note-list">
              <article className="booking-note-card">
                <h3>1. Điền thông tin cơ bản</h3>
                <p>
                  Khách nhập họ tên, số điện thoại, email và dịch vụ muốn đặt.
                </p>
              </article>
              <article className="booking-note-card">
                <h3>2. Chọn ngày giờ mong muốn</h3>
                <p>
                  Có thể ghi chú thêm về mẫu thiết kế, màu sắc hoặc số lượng khách.
                </p>
              </article>
              <article className="booking-note-card">
                <h3>3. Xác nhận và liên hệ lại</h3>
                <p>
                  Nhân viên kiểm tra lịch trống và xác nhận nhanh qua điện thoại
                  hoặc email.
                </p>
              </article>
            </div>
          </div>
          <BookingForm services={allServicesFlat} />
        </div>
      </section>
    </div>
  );
}
