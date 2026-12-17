import Image from 'next/image';
import Link from 'next/link';
import { Clock, Mail, MessageCircle, Phone } from 'lucide-react';
import { ArchPhoto } from '@/components/ArchPhoto';
import { PhotoWall } from '@/components/PhotoWall';
import { VideoGrid } from '@/components/VideoGrid';
import { MORE_SERVICES, REVIEWS, SERVICES, SITE, WHATSAPP_HELLO, mailHref, telHref } from '@/lib/site';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="hero-hindi" lang="hi">{SITE.hindiLine}</p>
            <h1>Divine Melodies by Mayank</h1>
            <p className="hero-lead">
              Live bhajan, kirtan and jagran for your home, mandir and family occasions.
            </p>
            <div className="actions">
              <Link href="/enquiry" className="btn btn-gold">Book a programme</Link>
              <a href="#videos" className="btn btn-light">Watch videos</a>
            </div>
          </div>
          <ArchPhoto
            src="/images/stage-portrait.jpg"
            alt="Mayank singing into a microphone, one hand held out to the audience"
          />
        </div>
      </section>

      <section id="about" className="section">
        <div className="wrap about-grid">
          <div className="about-photo">
            <Image
              src="/images/mandir-front.jpg"
              alt="Mayank with a tilak, singing in front of a wall of flowers at a mandir"
              fill
              sizes="(max-width: 900px) 100vw, 560px"
            />
          </div>
          <div>
            <h2>About Mayank</h2>
            <p>
              Mayank is a live bhajan singer. He sings for Shyam Baba, Mata Rani, Sai Baba and Rani Sati
              Dadi, in mandirs, pandals and family gatherings.
            </p>
            <p>
              He sings among the devotees, so that everyone joins in the kirtan. Tell us about your
              occasion and your family’s favourite bhajans, and the programme is planned around them.
            </p>
            <a href={WHATSAPP_HELLO} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <MessageCircle size={20} aria-hidden="true" /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section id="services" className="section section-tint">
        <div className="wrap">
          <div className="head">
            <h2>Our services</h2>
            <p>Every programme is sung live, from a small pooja at home to a full jagran.</p>
          </div>
          <ul className="cards">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="card">
                  <span className="card-photo">
                    <Image src={s.image} alt="" fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 290px" style={{ objectPosition: s.focus }} />
                  </span>
                  <span className="card-text">
                    <span className="card-name">{s.name}</span>
                    <span className="card-hindi" lang="hi">{s.hindi}</span>
                    <span className="card-more">View details</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="more-services">
            Also available: {MORE_SERVICES.join(' and ')}. <Link href="/enquiry">Ask about these</Link>
          </p>
        </div>
      </section>

      <section id="videos" className="section">
        <div className="wrap">
          <div className="head">
            <h2>Videos</h2>
            <p>Recordings from live programmes.</p>
          </div>
          <VideoGrid />
        </div>
      </section>

      <section id="photos" className="section section-tint">
        <div className="wrap">
          <div className="head"><h2>Photo gallery</h2></div>
          <PhotoWall />
        </div>
      </section>

      {REVIEWS.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="head"><h2>What families say</h2></div>
            <div className="reviews-grid">
              {REVIEWS.map((r) => (
                <figure key={r.name + r.occasion}>
                  <blockquote>{r.quote}</blockquote>
                  <figcaption><strong>{r.name}</strong> {r.occasion}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="contact" className="section contact">
        <div className="wrap contact-grid">
          <div>
            <h2>How to book</h2>
            <ol className="steps">
              <li>Send us the date, venue and programme you have in mind.</li>
              <li>We reply with availability and charges.</li>
              <li>We plan the bhajans and timings with you before the day.</li>
            </ol>
            <Link href="/enquiry" className="btn btn-gold">Fill the enquiry form</Link>
          </div>
          <div className="contact-card">
            <h2>Contact us</h2>
            <p>For bookings, speak to {SITE.bookingContact}.</p>
            <ul>
              <li><Phone size={20} aria-hidden="true" /><a href={telHref}>{SITE.phoneDisplay}</a></li>
              <li><MessageCircle size={20} aria-hidden="true" /><a href={WHATSAPP_HELLO} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a></li>
              <li><Mail size={20} aria-hidden="true" /><a href={mailHref}>{SITE.email}</a></li>
              <li><Clock size={20} aria-hidden="true" />{SITE.hours}</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
