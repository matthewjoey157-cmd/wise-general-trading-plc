import { Link, NavLink, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight, ArrowUp, MapPin, Phone, Mail } from 'lucide-react';
import { COMPANY, NAV_LINKS, OPERATIONS, BRANCHES, HIGHLIGHT_CARDS, IMG } from '@/data/site';
import Reveal from '@/components/Reveal';

const HEAD_OFFICE = BRANCHES.find((b) => b.key === 'addis') ?? BRANCHES[0];

export function BrandMark({ dark = false }: { dark?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3">
      <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded bg-brand-800">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-white" fill="currentColor" aria-hidden="true">
          <path d="M12 2 4 6v6c0 5 3.4 9.3 8 10 4.6-.7 8-5 8-10V6l-8-4Zm0 4.2 4 2v3.8c0 3.1-1.7 5.9-4 6.6-2.3-.7-4-3.5-4-6.6V8.2l4-2Z" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className={`block text-base font-bold tracking-tight ${dark ? 'text-brand-900' : 'text-white'}`}>
          Wise General Trading
        </span>
        <span className={`block text-[11px] font-medium uppercase tracking-[0.3em] ${dark ? 'text-sage-500' : 'text-brand-200'}`}>
          PLC
        </span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [opsOpen, setOpsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpsOpen(false);
  }, [location.pathname]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `nav-underline text-[13px] font-medium transition-colors duration-300 hover:-translate-y-0.5 ${
      isActive ? 'nav-underline-active text-white' : 'text-white/85 hover:text-white'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-900/95 shadow-lg shadow-black/10 backdrop-blur-md'
          : 'bg-gradient-to-b from-black/60 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandMark />

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) =>
            link.label === 'Operations & Highlights' ? (
              <div key={link.href} className="group relative">
                <NavLink to={link.href} className={navLinkClass} end>
                  {link.label}
                </NavLink>
                <div className="absolute left-1/2 top-full hidden w-64 -translate-x-1/2 pt-4 group-hover:block">
                  <div className="overflow-hidden rounded-md bg-white py-2 shadow-xl ring-1 ring-black/5">
                    {OPERATIONS.slice(0, 6).map((op) => (
                      <Link
                        key={op.slug}
                        to={`/operations/${op.slug}`}
                        className="block px-4 py-2.5 text-sm text-neutral-700 transition-colors hover:bg-brand-50 hover:text-brand-900"
                      >
                        {op.title}
                      </Link>
                    ))}
                    <Link
                      to="/operations"
                      className="mt-1 block border-t border-neutral-100 px-4 py-2.5 text-xs font-semibold uppercase tracking-widest text-brand-800 transition-colors hover:bg-brand-50"
                    >
                      View All Operations
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <NavLink key={link.href} to={link.href} className={navLinkClass} end={link.href === '/'}>
                {link.label}
              </NavLink>
            )
          )}
          <Link
            to="/quote"
            className="group inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-brand-900 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-100 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        className={`overflow-hidden bg-brand-900/98 backdrop-blur-md transition-all duration-500 ease-out lg:hidden ${
          open ? 'max-h-[760px] border-t border-white/10 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="space-y-1 px-4 py-4" aria-label="Mobile navigation">
          {NAV_LINKS.map((link, i) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === '/'}
              style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }}
              className={`block rounded-md px-3 py-3 text-sm font-medium text-white/90 transition-all duration-300 hover:bg-white/10 hover:pl-4 hover:text-white ${
                open ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
              }`}
            >
              {link.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => setOpsOpen((v) => !v)}
            className="flex w-full items-center justify-between rounded-md px-3 py-3 text-left text-sm font-medium text-white/90 transition-colors hover:bg-white/10"
            aria-expanded={opsOpen}
          >
            Our Operations
            <span className={`transition-transform duration-200 ${opsOpen ? 'rotate-180' : ''}`}>▾</span>
          </button>
          {opsOpen && (
            <div className="ml-3 space-y-1 border-l border-white/20 pl-3">
              {OPERATIONS.map((op) => (
                <NavLink
                  key={op.slug}
                  to={`/operations/${op.slug}`}
                  className="block rounded-md px-3 py-2.5 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {op.title}
                </NavLink>
              ))}
            </div>
          )}
          <Link
            to="/quote"
            className="mt-2 block rounded-md bg-white px-3 py-3 text-center text-sm font-semibold text-brand-900 transition-colors hover:bg-brand-100"
          >
            Request a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer className="relative bg-brand-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded bg-white/10">
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-white" fill="currentColor" aria-hidden="true">
                  <path d="M12 2 4 6v6c0 5 3.4 9.3 8 10 4.6-.7 8-5 8-10V6l-8-4Zm0 4.2 4 2v3.8c0 3.1-1.7 5.9-4 6.6-2.3-.7-4-3.5-4-6.6V8.2l4-2Z" />
                </svg>
              </span>
              <h2 className="text-lg font-bold">{COMPANY.name}</h2>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">{COMPANY.shortTagline}</p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-200">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="footer-link text-sm text-white/70 transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/quote" className="footer-link text-sm text-white/70 transition-colors duration-200 hover:text-white">
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-200">Head Office</h3>
            <ul className="mt-4 space-y-3.5">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-300" />
                <span className="text-sm leading-relaxed text-white/70">
                  {HEAD_OFFICE.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-brand-300" />
                <span className="text-sm text-white/70">{HEAD_OFFICE.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-brand-300" />
                <span className="text-sm text-white/70">{HEAD_OFFICE.email}</span>
              </li>
            </ul>
            <Link
              to="/quote"
              className="group mt-6 inline-flex items-center justify-center gap-2 rounded-md border border-white/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-brand-900 hover:shadow-lg"
            >
              Request a Quote
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <p className="text-xs text-white/60">&copy; 2026 {COMPANY.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-white/60">{COMPANY.tagline}</p>
            <Link
              to="/admin/login"
              className="text-xs text-white/40 transition-colors duration-200 hover:text-white/80"
            >
              Team Login
            </Link>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-brand-800 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-brand-700 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 ${
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </footer>
  );
}

export function HighlightGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {OPERATIONS.map((op) => (
        <Link
          key={op.slug}
          to={`/operations/${op.slug}`}
          className="group relative overflow-hidden rounded-lg shadow-sm transition-shadow duration-300 hover:shadow-xl"
        >
          <img
            src={op.image}
            alt={`${op.title} — ${op.eyebrow}`}
            loading="lazy"
            className="h-72 w-full object-cover transition-all duration-500 ease-out group-hover:scale-110"
          />
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{ background: 'linear-gradient(rgba(0,0,0,0) 45%, rgba(0,0,0,0.72) 100%)' }}
          />
          <span className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-sage-400 transition-transform duration-500 ease-out group-hover:scale-x-100" />
          <div className="absolute inset-x-0 bottom-0 p-5">
            <h3 className="text-base font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-sage-200">{op.title}</h3>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-white/75 transition-colors duration-300 group-hover:text-white/90">
              {op.eyebrow}
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-200 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
              Learn more
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function CtaBanner({
  eyebrow = 'Work With Us',
  heading = 'Interested in Our Supply or Export Capabilities?',
  body = 'Contact Wise General Trading PLC to discuss paper production materials, industrial raw material importation, or mineral export opportunities.',
  image = IMG.ctaShip,
  imageAlt = 'Cargo ship transporting containers at sea',
}: {
  eyebrow?: string;
  heading?: string;
  body?: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="relative overflow-hidden py-[70px] lg:py-[110px]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${image}')` }}
        role="img"
        aria-label={imageAlt}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(rgba(0,0,0,0) 0%, rgba(0,0,0,0.72) 100%)' }}
      />
      <div className="absolute inset-0 bg-brand-950/60" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal direction="none">
          <p className="eyebrow-light justify-center">{eyebrow}</p>
          <h2 className="mt-5 text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl">
            {heading}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.7] text-white/85 sm:text-lg">{body}</p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/quote" className="btn-primary group">
              Request a Quote
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link to="/contact" className="btn-outline-light">
              Contact Our Team
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
