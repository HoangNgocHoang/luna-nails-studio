"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Trang chủ" },
  { href: "/about", label: "Giới thiệu" },
  { href: "/services", label: "Dịch vụ" },
  { href: "/booking", label: "Đặt lịch" },
  { href: "/gallery", label: "Thư viện" },
  { href: "/reviews", label: "Đánh giá" },
  { href: "/contact", label: "Liên hệ" }
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" aria-label="Luna Nails Studio">
          <span className="brand-mark">
            Luna
            <span className="brand-subtitle">Nails Studio</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Điều hướng chính">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${isActive ? "nav-link-active" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
