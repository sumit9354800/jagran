'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { Mail, MessageCircle, Phone, Trash2 } from 'lucide-react';
import { MORE_SERVICES, SERVICES, SITE, getService, telHref, whatsappHref } from '@/lib/site';

const STORAGE_KEY = 'divine_melodies_enquiries_v1';
const TIMES = ['Morning', 'Afternoon', 'Evening', 'All night (jagran)'];
const SIZES = ['Up to 50 people', '50 to 150 people', '150 to 500 people', 'More than 500 people'];
const SERVICE_NAMES = [...SERVICES.map((s) => s.name), ...MORE_SERVICES, 'Not sure yet'];

interface Enquiry {
  id: string;
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  venue: string;
  size: string;
  notes: string;
}
type Errors = Partial<Record<'name' | 'phone' | 'date' | 'venue', string>>;

const FIELD_ORDER = ['date', 'venue', 'name', 'phone'] as const;

function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function readableDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'long', year: 'numeric',
  });
}

function toMessage(e: Enquiry): string {
  return [
    'Jai Shri Shyam! I would like to book a programme.',
    '',
    `Programme: ${e.service}`,
    `Date: ${readableDate(e.date)}`,
    `Time: ${e.time}`,
    `Venue: ${e.venue}`,
    `Guests: ${e.size}`,
    `Name: ${e.name}`,
    `Phone: ${e.phone}`,
    ...(e.notes ? [`Notes: ${e.notes}`] : []),
    '',
    'Please let me know if the date is free, and the charges.',
  ].join('\n');
}

const toMail = (e: Enquiry) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(`Booking enquiry: ${e.service}, ${readableDate(e.date)}`)}&body=${encodeURIComponent(toMessage(e))}`;

function save(list: Enquiry[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Private browsing can block storage. The enquiry itself still works.
  }
}

export function EnquiryForm() {
  const requested = getService(useSearchParams().get('service') ?? '')?.name;
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<Enquiry | null>(null);
  const [saved, setSaved] = useState<Enquiry[]>([]);
  const [minDate, setMinDate] = useState('');

  useEffect(() => {
    setMinDate(todayIso());
    try {
      const list = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      if (Array.isArray(list)) setSaved(list);
    } catch {
      // Nothing saved, or storage is blocked.
    }
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? '').trim();
    const enquiry: Enquiry = {
      id: String(Date.now()),
      name: get('name'),
      phone: get('phone'),
      service: get('service'),
      date: get('date'),
      time: get('time'),
      venue: get('venue'),
      size: get('size'),
      notes: get('notes'),
    };

    const next: Errors = {};
    if (enquiry.name.length < 2) next.name = 'Enter your name.';
    if (!/^(0|91)?[6-9]\d{9}$/.test(enquiry.phone.replace(/\D/g, '')))
      next.phone = 'Enter a 10-digit mobile number.';
    if (!enquiry.date) next.date = 'Choose a date.';
    else if (enquiry.date < todayIso()) next.date = 'Choose today or a later date.';
    if (enquiry.venue.length < 3) next.venue = 'Enter the city and area.';
    setErrors(next);

    const first = FIELD_ORDER.find((f) => next[f]);
    if (first) {
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    window.open(whatsappHref(toMessage(enquiry)), '_blank', 'noopener,noreferrer');
    const list = [enquiry, ...saved].slice(0, 6);
    setSaved(list);
    save(list);
    setSent(enquiry);
    window.scrollTo({ top: 0 });
  };

  const remove = (id: string) => {
    const list = saved.filter((e) => e.id !== id);
    setSaved(list);
    save(list);
  };

  if (sent) {
    return (
      <div className="sent" role="status">
        <h2>Press send in WhatsApp to finish</h2>
        <p>
          Your details are written out in a WhatsApp message to {SITE.bookingContact}. Nothing reaches
          us until you press send there. If WhatsApp did not open, use a button below.
        </p>
        <dl>
          <div><dt>Programme</dt><dd>{sent.service}</dd></div>
          <div><dt>Date</dt><dd>{readableDate(sent.date)}, {sent.time.toLowerCase()}</dd></div>
          <div><dt>Venue</dt><dd>{sent.venue}</dd></div>
          <div><dt>Guests</dt><dd>{sent.size}</dd></div>
        </dl>
        <div className="sent-actions">
          <a className="btn btn-primary" href={whatsappHref(toMessage(sent))} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={20} aria-hidden="true" /> Open WhatsApp
          </a>
          <a className="btn btn-line" href={toMail(sent)}><Mail size={20} aria-hidden="true" /> Email instead</a>
          <a className="btn btn-line" href={telHref}><Phone size={20} aria-hidden="true" /> Call</a>
        </div>
        <button type="button" className="text-link" onClick={() => setSent(null)}>Make another enquiry</button>
      </div>
    );
  }

  const field = (name: keyof Errors) => ({
    id: name,
    name,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    onChange: () => errors[name] && setErrors((prev) => ({ ...prev, [name]: undefined })),
  });
  const error = (name: keyof Errors) =>
    errors[name] && <span className="error" id={`${name}-error`}>{errors[name]}</span>;

  return (
    <>
      <form onSubmit={submit} noValidate className="form">
        <div className="field field-wide">
          <label htmlFor="service">Programme</label>
          <select id="service" name="service" key={requested} defaultValue={requested ?? SERVICE_NAMES[0]}>
            {SERVICE_NAMES.map((n) => <option key={n}>{n}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="date">Date</label>
          <input type="date" min={minDate || undefined} {...field('date')} />
          {error('date')}
        </div>
        <div className="field">
          <label htmlFor="time">Time of day</label>
          <select id="time" name="time" defaultValue="Evening">
            {TIMES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="venue">City and area</label>
          <input type="text" autoComplete="address-level2" {...field('venue')} />
          {error('venue')}
        </div>
        <div className="field">
          <label htmlFor="size">Guests</label>
          <select id="size" name="size" defaultValue={SIZES[1]}>
            {SIZES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input type="text" autoComplete="name" {...field('name')} />
          {error('name')}
        </div>
        <div className="field">
          <label htmlFor="phone">Mobile number</label>
          <input type="tel" inputMode="tel" autoComplete="tel" {...field('phone')} />
          {error('phone')}
        </div>
        <div className="field field-wide">
          <label htmlFor="notes">Occasion or favourite bhajans (optional)</label>
          <textarea id="notes" name="notes" rows={4} />
        </div>
        <button type="submit" className="btn btn-primary field-wide">
          <MessageCircle size={20} aria-hidden="true" /> Continue on WhatsApp
        </button>
      </form>

      {saved.length > 0 && (
        <div className="saved">
          <h2>Your earlier enquiries</h2>
          <p>Kept on this device only.</p>
          <ul>
            {saved.map((e) => (
              <li key={e.id}>
                <a href={whatsappHref(toMessage(e))} target="_blank" rel="noopener noreferrer">{e.service}</a>
                <span>{readableDate(e.date)}</span>
                <button type="button" onClick={() => remove(e.id)} aria-label={`Remove enquiry for ${e.service}`}>
                  <Trash2 size={18} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
