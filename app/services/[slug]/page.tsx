import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { ServiceVideo } from '@/components/ServiceVideo';
import { SERVICES, getService, getVideo, whatsappHref } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const video = getVideo(service.video);
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <section className="service-hero">
        <div className="wrap service-hero-grid">
          <div>
            <h1>{service.name}</h1>
            <p className="hero-hindi" lang="hi">{service.hindi}</p>
            <p className="hero-lead">{service.summary}</p>
            <div className="hero-actions">
              <Link href={`/enquiry?service=${service.slug}`} className="btn btn-primary">Check a date</Link>
              <a
                href={whatsappHref(`Jai Shri Shyam! I would like to ask about ${service.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line"
              >
                <MessageCircle size={20} aria-hidden="true" /> Ask on WhatsApp
              </a>
            </div>
          </div>
          <div className="service-photo">
            <Image src={service.image} alt={service.alt} fill priority sizes="(max-width: 900px) 90vw, 440px" style={{ objectPosition: service.focus }} />
          </div>
        </div>
      </section>

      <section className="service-body">
        <div className="wrap service-body-grid">
          <div>
            <h2>What’s included</h2>
            <ul className="includes">{service.includes.map((line) => <li key={line}>{line}</li>)}</ul>
            <h2>Good for</h2>
            <p>{service.goodFor}.</p>
          </div>
          {video && <ServiceVideo video={video} />}
        </div>
      </section>

      <section className="others">
        <div className="wrap">
          <h2>Other programmes</h2>
          <ul>
            {others.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
