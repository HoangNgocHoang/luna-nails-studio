import Link from "next/link";
import type { SiteContact } from "@/lib/site-data";

export function Footer({ contact }: { contact: SiteContact }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-copy">
          <strong>Luna Nails Studio</strong>
          <p>
            {contact.address} · {contact.phone}
          </p>
        </div>
        <div className="footer-copy">
          <p>{contact.hours}</p>
          <Link href="/booking">Đặt lịch ngay</Link>
        </div>
      </div>
    </footer>
  );
}
