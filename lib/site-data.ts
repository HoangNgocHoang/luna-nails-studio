export type ServiceItem = {
  group: string;
  tag: string;
  name: string;
  description: string;
  price: string;
  duration: string;
};

export type ReviewItem = {
  name: string;
  stars: number;
  content: string;
};

export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  image: string;
  description: string;
};

export type SiteContact = {
  address: string;
  phone: string;
  email: string;
  hours: string;
};

export const quickFacts = [
  { value: "7 ngày", label: "Mở cửa mỗi tuần" },
  { value: "20+", label: "Mẫu thiết kế nổi bật" },
  { value: "4.9/5", label: "Đánh giá mẫu từ khách" }
];

export const featuredServices: ServiceItem[] = [
  {
    group: "Manicure",
    tag: "Bán chạy",
    name: "Classic Manicure",
    description: "Cắt da, tạo form móng, dưỡng và sơn hoàn thiện nhẹ nhàng.",
    price: "250.000đ",
    duration: "45 phút"
  },
  {
    group: "Gel Polish",
    tag: "Ưa chuộng",
    name: "Gel Polish Premium",
    description: "Sơn gel bền đẹp, bóng mịn, phù hợp lịch bận rộn hằng tuần.",
    price: "380.000đ",
    duration: "60 phút"
  },
  {
    group: "Spa Treatment",
    tag: "Thư giãn",
    name: "Luxury Hand Spa",
    description: "Tẩy tế bào chết, massage tay và ủ dưỡng giúp da mềm mịn.",
    price: "420.000đ",
    duration: "50 phút"
  }
];

export const serviceGroups = [
  {
    group: "Manicure",
    subtitle: "Chăm sóc cơ bản",
    description:
      "Các dịch vụ chăm sóc móng tay gọn gàng, sạch và thanh lịch cho nhu cầu hằng ngày.",
    items: [
      {
        group: "Manicure",
        tag: "Cơ bản",
        name: "Classic Manicure",
        description: "Cắt da, tạo form móng, đánh bóng và dưỡng nhẹ.",
        price: "250.000đ",
        duration: "45 phút"
      },
      {
        group: "Manicure",
        tag: "Chăm sóc",
        name: "Deluxe Manicure",
        description: "Bao gồm massage tay, ủ dưỡng và chăm sóc biểu bì kỹ hơn.",
        price: "350.000đ",
        duration: "60 phút"
      }
    ]
  },
  {
    group: "Pedicure",
    subtitle: "Chăm sóc bàn chân",
    description:
      "Giúp bàn chân sạch sẽ, thư giãn và tạo cảm giác dễ chịu sau những ngày di chuyển nhiều.",
    items: [
      {
        group: "Pedicure",
        tag: "Êm ái",
        name: "Classic Pedicure",
        description: "Làm sạch, tạo form móng, cắt da và dưỡng chân cơ bản.",
        price: "320.000đ",
        duration: "50 phút"
      },
      {
        group: "Pedicure",
        tag: "Spa",
        name: "Spa Pedicure",
        description: "Ngâm chân thảo mộc, tẩy da chết và massage chân thư giãn.",
        price: "480.000đ",
        duration: "75 phút"
      }
    ]
  },
  {
    group: "Gel Polish",
    subtitle: "Bền và bóng",
    description:
      "Lựa chọn lý tưởng nếu bạn muốn bộ móng giữ độ bền tốt và màu sắc đều đẹp lâu hơn.",
    items: [
      {
        group: "Gel Polish",
        tag: "Bền đẹp",
        name: "Gel Color Single Tone",
        description: "Sơn gel một màu tối giản, phù hợp phong cách thanh lịch.",
        price: "380.000đ",
        duration: "60 phút"
      },
      {
        group: "Gel Polish",
        tag: "Nổi bật",
        name: "Gel French / Ombre",
        description: "Biến tấu gel với đầu móng French hoặc hiệu ứng ombre mềm mại.",
        price: "450.000đ",
        duration: "75 phút"
      }
    ]
  },
  {
    group: "Acrylic Nails",
    subtitle: "Tạo form",
    description:
      "Dành cho khách muốn nối móng, tạo form chắc chắn và giữ kiểu lâu dài.",
    items: [
      {
        group: "Acrylic Nails",
        tag: "Tạo form",
        name: "Acrylic Full Set",
        description: "Nối móng full set với form tự nhiên hoặc cá tính theo yêu cầu.",
        price: "650.000đ",
        duration: "100 phút"
      },
      {
        group: "Acrylic Nails",
        tag: "Bảo trì",
        name: "Acrylic Refill",
        description: "Dặm lại móng acrylic đã mọc dài để giữ form đẹp và chắc.",
        price: "450.000đ",
        duration: "75 phút"
      }
    ]
  },
  {
    group: "Nail Art",
    subtitle: "Thiết kế riêng",
    description:
      "Tạo điểm nhấn cho bộ móng bằng họa tiết, đá, charm hoặc thiết kế theo chủ đề.",
    items: [
      {
        group: "Nail Art",
        tag: "Thiết kế",
        name: "Minimal Nail Art",
        description: "Điểm nhấn nhẹ với line art, nhũ hoặc sticker tinh tế.",
        price: "150.000đ+",
        duration: "20-30 phút"
      },
      {
        group: "Nail Art",
        tag: "Cao cấp",
        name: "Luxury Custom Design",
        description: "Thiết kế cá nhân hóa với đá, charm và phối màu cầu kỳ.",
        price: "350.000đ+",
        duration: "40-60 phút"
      }
    ]
  },
  {
    group: "Spa Treatment",
    subtitle: "Nuôi dưỡng",
    description:
      "Các liệu trình giúp da tay chân mềm mại và thư giãn hơn trong quá trình làm đẹp.",
    items: [
      {
        group: "Spa Treatment",
        tag: "Dưỡng",
        name: "Paraffin Hand Treatment",
        description: "Ủ paraffin giúp da tay mềm, hỗ trợ giữ ẩm và thư giãn.",
        price: "220.000đ",
        duration: "25 phút"
      },
      {
        group: "Spa Treatment",
        tag: "Thư giãn",
        name: "Herbal Foot Therapy",
        description: "Ngâm chân thảo mộc kết hợp massage và dưỡng chuyên sâu.",
        price: "390.000đ",
        duration: "40 phút"
      }
    ]
  },
  {
    group: "Waxing",
    subtitle: "Nếu có thêm",
    description:
      "Khu vực dịch vụ bổ sung dành cho khách muốn chăm sóc nhanh trong cùng buổi hẹn.",
    items: [
      {
        group: "Waxing",
        tag: "Phụ trợ",
        name: "Waxing Tay / Chân",
        description: "Làm sạch lông nhẹ nhàng với sản phẩm dịu da.",
        price: "180.000đ - 420.000đ",
        duration: "20-45 phút"
      }
    ]
  }
];

export const allServicesFlat = serviceGroups.flatMap((group) =>
  group.items.map((item) => item.name)
);

export const homeHighlights = [
  {
    icon: "✦",
    title: "Không gian nữ tính, sạch sẽ",
    description:
      "Tone màu nhẹ nhàng, ánh sáng dịu và bố cục gọn tạo cảm giác thư thái từ khi bước vào."
  },
  {
    icon: "✧",
    title: "Thợ có kinh nghiệm",
    description:
      "Đội ngũ hiểu form móng, phối màu tốt và biết điều chỉnh thiết kế theo nhu cầu thực tế."
  },
  {
    icon: "❀",
    title: "Sản phẩm được chọn lọc",
    description:
      "Ưu tiên dòng sơn và dưỡng có độ bền, màu đẹp và mang lại cảm giác dễ chịu khi sử dụng."
  }
];

export const teamValues = [
  {
    icon: "1",
    title: "Chuyên nghiệp",
    description:
      "Tư vấn rõ ràng, thao tác chỉn chu và luôn giữ đúng tinh thần phục vụ lịch sự, nhẹ nhàng."
  },
  {
    icon: "2",
    title: "Sạch sẽ",
    description:
      "Dụng cụ được vệ sinh kỹ, không gian luôn gọn gàng để khách hàng cảm thấy an tâm."
  },
  {
    icon: "3",
    title: "Thư giãn",
    description:
      "Nhịp phục vụ vừa phải, âm nhạc nhẹ và không gian thoáng tạo trải nghiệm làm đẹp dễ chịu."
  }
];

export const strengths = [
  {
    title: "Thợ có tay nghề và gu thẩm mỹ tốt",
    description:
      "Luna chú trọng kỹ năng form móng, độ bền và tư duy màu sắc để mỗi bộ móng vừa đẹp vừa hợp người dùng."
  },
  {
    title: "Sản phẩm chất lượng, dễ nâng cấp về sau",
    description:
      "Website và nội dung được tổ chức để bạn dễ cập nhật bảng giá, dịch vụ và hình ảnh khi tiệm phát triển."
  },
  {
    title: "Không gian đẹp, phù hợp chụp hình",
    description:
      "Tiệm hướng tới cảm giác sang trọng nhẹ nhàng, tạo ấn tượng tốt cả khi khách tới trực tiếp lẫn khi xem online."
  }
];

export const reviews: ReviewItem[] = [
  {
    name: "Minh Anh",
    stars: 5,
    content:
      "Tiệm rất xinh và sạch. Mình làm gel ombre, màu lên rất sang và giữ được lâu. Nhân viên tư vấn cực kỳ nhẹ nhàng."
  },
  {
    name: "Thảo Vy",
    stars: 5,
    content:
      "Điểm mình thích nhất là không gian thư giãn và thao tác rất cẩn thận. Mẫu móng giống ảnh tham khảo đến 90%."
  },
  {
    name: "Lan Hương",
    stars: 5,
    content:
      "Mình đặt lịch online thấy tiện, tới nơi được tiếp đón nhanh. Pedicure và massage chân rất dễ chịu."
  },
  {
    name: "Tú Quyên",
    stars: 4,
    content:
      "Phong cách của tiệm nhẹ nhàng, hợp những bạn thích tone nude và kiểu thanh lịch. Sẽ quay lại để làm bridal set."
  }
];

export const galleryFilters = [
  { value: "all", label: "Tất cả" },
  { value: "simple", label: "Simple" },
  { value: "luxury", label: "Luxury" },
  { value: "acrylic", label: "Acrylic" },
  { value: "gel", label: "Gel" },
  { value: "nail-art", label: "Nail Art" },
  { value: "bridal", label: "Bridal" },
  { value: "seasonal", label: "Seasonal" }
];

export const galleryItems: GalleryItem[] = [
  {
    id: "simple-01",
    title: "Simple Nude Glow",
    category: "simple",
    categoryLabel: "Simple",
    image: "/images/gallery-simple-01.svg",
    description: "Mẫu tối giản với nền nude sữa và điểm nhũ nhẹ."
  },
  {
    id: "luxury-01",
    title: "Champagne Crystal",
    category: "luxury",
    categoryLabel: "Luxury",
    image: "/images/gallery-luxury-01.svg",
    description: "Phong cách sang trọng với nhũ champagne và đá đính tinh tế."
  },
  {
    id: "acrylic-01",
    title: "Soft Acrylic Almond",
    category: "acrylic",
    categoryLabel: "Acrylic",
    image: "/images/gallery-acrylic-01.svg",
    description: "Form almond mềm mại, phù hợp khách thích móng thanh thoát."
  },
  {
    id: "gel-01",
    title: "Rose Gel Mirror",
    category: "gel",
    categoryLabel: "Gel",
    image: "/images/gallery-gel-01.svg",
    description: "Hiệu ứng gel bóng gương với tone hồng ánh kim."
  },
  {
    id: "nail-art-01",
    title: "Minimal Line Art",
    category: "nail-art",
    categoryLabel: "Nail Art",
    image: "/images/gallery-nail-art-01.svg",
    description: "Line art thanh mảnh phối nền nude giúp tổng thể vẫn rất tinh tế."
  },
  {
    id: "bridal-01",
    title: "Bridal Pearl Set",
    category: "bridal",
    categoryLabel: "Bridal",
    image: "/images/gallery-bridal-01.svg",
    description: "Bộ móng cô dâu với hạt ngọc và tông trắng kem sang trọng."
  },
  {
    id: "seasonal-01",
    title: "Spring Blossom",
    category: "seasonal",
    categoryLabel: "Seasonal",
    image: "/images/gallery-seasonal-01.svg",
    description: "Tông hoa xuân nhẹ nhàng với họa tiết cánh hoa nhỏ."
  },
  {
    id: "luxury-02",
    title: "Golden Ribbon",
    category: "luxury",
    categoryLabel: "Luxury",
    image: "/images/gallery-luxury-02.svg",
    description: "Nền sữa pha vàng champagne với họa tiết ruy băng ánh kim."
  },
  {
    id: "gel-02",
    title: "Milky Pink Gel",
    category: "gel",
    categoryLabel: "Gel",
    image: "/images/gallery-gel-02.svg",
    description: "Mẫu gel hồng sữa phù hợp đi làm, đi học và hẹn hò."
  }
];

export const siteContact: SiteContact = {
  address: "125 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
  phone: "0901 234 567",
  email: "hello@lunanailsstudio.vn",
  hours: "Mở cửa hằng ngày: 09:00 - 20:30"
};

export const socialLinks = [
  { label: "Facebook", href: "https://facebook.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "TikTok", href: "https://tiktok.com" }
];
