'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE, mailHref, telHref } from '@/lib/site';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/#services', label: 'Services' },
  { href: '/#videos', label: 'Videos' },
  { href: '/#photos', label: 'Gallery' },
  { href: '/#contact', label: 'Contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
    <div className="topbar">
      <div className="wrap">
        <span lang="hi">॥ जय श्री श्याम ॥</span>
        <span className="topbar-contact">
          <a href={telHref}>{SITE.phoneDisplay}</a>
          <a href={mailHref}>{SITE.email}</a>
        </span>
      </div>
    </div>
    <header className="site-header">
      <div className="wrap header-row">
        <Link href="/" className="wordmark" onClick={close}>
          Divine Melodies<span>by Mayank</span>
        </Link>
        <nav aria-label="Main" className={open ? 'nav nav-open' : 'nav'} id="main-nav">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} onClick={close}>
              {link.label}
            </Link>
          ))}
          <Link href="/enquiry" className="btn btn-primary btn-small" onClick={close}>
            Book now
          </Link>
        </nav>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
    </>
  );
}
