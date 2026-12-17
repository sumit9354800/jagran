import Link from 'next/link';
import { MessageCircle, Phone } from 'lucide-react';
import { SERVICES, SITE, WHATSAPP_HELLO, mailHref, telHref } from '@/lib/site';

export function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <p className="footer-name">{SITE.name}</p>
            <p lang="hi">{SITE.hindiLine}</p>
          </div>
          <ul className="footer-services">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
          <div className="footer-contact">
            <p>Bookings: {SITE.bookingContact}</p>
            <p><a href={telHref}>{SITE.phoneDisplay}</a></p>
            <p><a href={mailHref}>{SITE.email}</a></p>
            <p>{SITE.hours}</p>
          </div>
        </div>
        <p className="wrap footer-legal">© {new Date().getFullYear()} {SITE.name}</p>
      </footer>
      <div className="quick-bar">
        <a href={telHref}><Phone size={20} aria-hidden="true" /> Call</a>
        <a href={WHATSAPP_HELLO} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={20} aria-hidden="true" /> WhatsApp
        </a>
      </div>
    </>
  );
}
