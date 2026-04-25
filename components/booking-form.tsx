"use client";

import { FormEvent, useState } from "react";

type BookingFormProps = {
  services: string[];
};

export function BookingForm({ services }: BookingFormProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <div className="booking-form-card">
      <span className="eyebrow">Form booking</span>
      <h2>Đặt lịch hẹn</h2>
      <p>
        Sau này bạn có thể thay xử lý hiện tại bằng API route để gửi email hoặc
        lưu dữ liệu thật.
      </p>

      {submitted ? (
        <div className="success-message">
          Đặt lịch thành công. Luna Nails Studio sẽ liên hệ lại với bạn trong
          thời gian sớm nhất để xác nhận lịch hẹn.
        </div>
      ) : null}

      <form className="booking-form" onSubmit={handleSubmit}>
        <div className="field-grid">
          <div className="form-field">
            <label htmlFor="name">Họ tên</label>
            <input id="name" name="name" placeholder="Nguyễn Thị Anh" required />
          </div>
          <div className="form-field">
            <label htmlFor="phone">Số điện thoại</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="0901 234 567"
              required
            />
          </div>
        </div>

        <div className="field-grid">
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="ban@example.com"
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="service">Dịch vụ muốn đặt</label>
            <select id="service" name="service" required defaultValue="">
              <option value="" disabled>
                Chọn một dịch vụ
              </option>
              {services.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field-grid">
          <div className="form-field">
            <label htmlFor="datetime">Ngày giờ mong muốn</label>
            <input id="datetime" name="datetime" type="datetime-local" required />
          </div>
          <div className="form-field">
            <label htmlFor="note">Ghi chú thêm</label>
            <input
              id="note"
              name="note"
              placeholder="Mẫu nhẹ nhàng, tone nude..."
            />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="details">Yêu cầu chi tiết</label>
          <textarea
            id="details"
            name="details"
            placeholder="Mô tả thêm mẫu mong muốn, số lượng người đi cùng hoặc dịp đặc biệt."
          />
        </div>

        <button type="submit" className="button button-primary">
          Gửi yêu cầu đặt lịch
        </button>
      </form>
    </div>
  );
}
