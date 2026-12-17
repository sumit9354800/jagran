import type { Metadata } from 'next';
import { Suspense } from 'react';
import { EnquiryForm } from '@/components/EnquiryForm';
import { SITE, mailHref, telHref } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Book a programme',
  description: 'Tell us your date, venue and programme, and send it to us on WhatsApp.',
  alternates: { canonical: '/enquiry' },
};

export default function EnquiryPage() {
  return (
    <section className="enquiry">
      <div className="wrap enquiry-grid">
        <div className="enquiry-intro">
          <h1>Check a date</h1>
          <p>
            Fill this in and it opens as a ready-written WhatsApp message. {SITE.bookingContact} will
            reply with availability and charges.
          </p>
          <div className="enquiry-contact">
            <a href={telHref} className="book-phone">{SITE.phoneDisplay}</a>
            <a href={mailHref}>{SITE.email}</a>
            <p>{SITE.hours}</p>
          </div>
          <p>For Navratri, Ekadashi and Janmashtami, ask one to two weeks ahead.</p>
        </div>
        <div className="enquiry-card">
          <Suspense fallback={<p>Loading the form…</p>}>
            <EnquiryForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
