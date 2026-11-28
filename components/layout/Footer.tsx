import Link from 'next/link'

import { brandLines, contact } from '../../lib/tokens'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Catering Menu', href: '/services/catering/menu' },
  { label: 'Pictures', href: '/pictures' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

const socialLinks = [
  { label: 'Instagram', href: contact.instagram },
  { label: 'YouTube', href: contact.youtube },
  { label: 'Facebook', href: contact.facebook },
]

export function Footer() {
  return (
    <footer className="bg-[var(--color-wine)] text-[var(--color-white)]">
      <div className="container section-pad pb-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr_1fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-gold-primary)]">
              Shree Anand
            </p>
            <p className="mt-3 font-serif text-2xl text-[var(--color-white)]">Caterers &amp; Decorators</p>
            <p className="mt-4 max-w-md text-sm leading-7 text-[var(--color-white)]/75">
              {brandLines.tagline5}
            </p>
            <ul className="mt-6 flex flex-wrap gap-3" aria-label="Shree Anand on social media">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full border border-[var(--color-gold-primary)]/60 px-4 py-2 text-xs uppercase tracking-[0.12em] text-[var(--color-white)]/90 transition-colors hover:bg-[var(--color-gold-primary)] hover:text-[var(--color-near-black)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm uppercase tracking-[0.14em] text-[var(--color-gold-primary)]">
              Quick links
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--color-white)]/80">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-[var(--color-gold-primary)]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm uppercase tracking-[0.14em] text-[var(--color-gold-primary)]">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--color-white)]/80">
              <li>
                <a href={`tel:${contact.phone1.replace(/\s+/g, '')}`} className="hover:text-[var(--color-gold-primary)]">
                  {contact.phone1Name}: {contact.phone1}
                </a>
              </li>
              <li>
                <a href={`tel:${contact.phone2.replace(/\s+/g, '')}`} className="hover:text-[var(--color-gold-primary)]">
                  {contact.phone2Name}: {contact.phone2}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="hover:text-[var(--color-gold-primary)]">
                  {contact.email}
                </a>
              </li>
              <li>{contact.address.full}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--color-gold-primary)]/30 pt-6 text-xs uppercase tracking-[0.12em] text-[var(--color-white)]/70">
          © {new Date().getFullYear()} Shree Anand Caterers &amp; Decorators
        </div>
      </div>
    </footer>
  )
}
