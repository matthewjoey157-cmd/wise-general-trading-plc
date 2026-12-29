import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Mail,
  Globe2,
  MapPin,
  Award,
  Handshake,
  ArrowDownLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import { CtaBanner, HighlightGrid } from '@/components/Shared';
import Reveal from '@/components/Reveal';
import { IMG, COMPANY, BRANCHES } from '@/data/site';

const WHY_US = [
  'Diversified trading activities across industrial inputs and Ethiopian export products.',
  'Industrial supply focus and attention to customer material requirements.',
  'International trade orientation connecting local requirements and products with global markets.',
  'Professional communication and a commitment to dependable business relationships.',
];

const BUSINESS_AREAS = [
  {
    title: 'Paper Production Materials',
    text: 'Importation and supply of materials and inputs required for paper manufacturing and production operations.',
    slug: 'paper-production-inputs',
  },
  {
    title: 'Industrial Raw Materials',
    text: 'Importation and supply of raw materials supporting industrial, manufacturing, and commercial requirements.',
    slug: 'industrial-raw-materials',
  },
  {
    title: 'Ethiopian Coffee Export',
    text: 'Connecting Ethiopian coffee products with international trade opportunities.',
    slug: 'ethiopian-coffee-export',
  },
  {
    title: 'Mineral Export',
    text: 'Facilitating the export of mineral products from Ethiopia to international markets.',
    slug: 'mineral-export-operations',
  },
];

const SLIDES = [
  { image: IMG.heroPort, alt: 'Aerial view of a modern shipping container port' },
  { image: IMG.containersAerial, alt: 'Stacked shipping containers at an international terminal' },
  { image: IMG.shipSea, alt: 'Cargo ship crossing the open sea' },
  { image: IMG.warehouseAisle, alt: 'Industrial warehouse aisle with organized stock' },
];

export default function Home() {
  const headOffice = BRANCHES[0];
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrollY(window.scrollY));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const parallax = Math.min(scrollY * 0.25, 220);

  return (
    <>
      {/* Hero */}
      <section
        id="home"
        ref={heroRef}
        className="relative flex min-h-[640px] items-center overflow-hidden lg:min-h-[720px]"
      >
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          {SLIDES.map((s, i) => (
            <div
              key={s.image}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
                i === slide ? 'opacity-100' : 'opacity-0'
              } ${i === 0 ? 'animate-hero-zoom' : ''}`}
              style={{
                backgroundImage: `url('${s.image}')`,
                transform: `translateY(${parallax * 0.4}px)`,
              }}
              role={i === slide ? 'img' : undefined}
              aria-label={i === slide ? s.alt : undefined}
            />
          ))}
        </div>
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'linear-gradient(rgba(0,0,0,0) 0%, rgba(0,0,0,0.72) 100%)' }}
        />
        <div className="absolute inset-0 bg-black/30" />

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-24 pt-40 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow-light animate-fade-up" style={{ animationDelay: '150ms' }}>
              Import &bull; Export &bull; Industrial Supply
            </p>
            <h1
              className="animate-fade-up mt-6 text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl"
              style={{ animationDelay: '320ms' }}
            >
              Connecting Ethiopian Industry with Global Markets
            </h1>
            <p
              className="animate-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl"
              style={{ animationDelay: '540ms' }}
            >
              Reliable sourcing and supply of paper production inputs, industrial raw materials, and
              mineral exports.
            </p>
            <div
              className="animate-fade-up mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
              style={{ animationDelay: '720ms' }}
            >
              <Link to="/operations" className="btn-primary group">
                Explore Our Operations
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link to="/contact" className="btn-outline-light">
                <Mail className="h-4 w-4" />
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>

        {/* Slide controls */}
        <div className="absolute bottom-24 right-4 z-10 hidden items-center gap-2 sm:right-8 md:flex lg:right-12">
          <button
            type="button"
            onClick={() => setSlide((s) => (s - 1 + SLIDES.length) % SLIDES.length)}
            aria-label="Previous background image"
            className="rounded-full bg-white/10 p-2.5 text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-white/25"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setSlide((s) => (s + 1) % SLIDES.length)}
            aria-label="Next background image"
            className="rounded-full bg-white/10 p-2.5 text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-white/25"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <div className="absolute bottom-24 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 md:left-auto md:right-24 md:translate-x-0">
          {SLIDES.map((s, i) => (
            <button
              key={s.image}
              type="button"
              onClick={() => setSlide(i)}
              aria-label={`Show background image ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === slide ? 'w-8 bg-white' : 'w-3 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        <a
          href="#who-we-are"
          aria-label="Scroll to content"
          className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 text-white/80 transition-colors hover:text-white md:block"
        >
          <ChevronDown className="animate-scroll-hint h-7 w-7" />
        </a>
      </section>

      {/* Company introduction */}
      <section id="who-we-are" className="bg-white py-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <p className="eyebrow">Who We Are</p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-brand-900 sm:text-4xl">
                A Trading Partner Built Around Opportunity
              </h2>
              <p className="mt-6 text-base leading-[1.7] text-neutral-600 sm:text-lg">
                {COMPANY.name} is a diversified trading company engaged in the importation and supply
                of industrial raw materials and paper-production inputs, alongside the export of
                Ethiopian coffee and mineral products. Our activities connect industrial requirements
                with sourcing opportunities and support trade between Ethiopia and international
                markets.
              </p>
              <Link to="/about" className="btn-outline-dark group mt-8">
                Learn More About Us
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>

            {/* Import / Export two-column overview */}
            <div className="grid gap-5 sm:grid-cols-2">
              <Reveal direction="left" delay={100}>
                <div className="group h-full rounded-lg bg-neutralbg p-6 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-800 transition-transform duration-300 group-hover:scale-110">
                    <ArrowDownLeft className="h-5 w-5 text-white" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-brand-900">Import Operations</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    We facilitate sourcing and importation of industrial inputs — paper-production
                    materials and industrial raw materials for Ethiopian businesses.
                  </p>
                </div>
              </Reveal>
              <Reveal direction="right" delay={200}>
                <div className="group h-full rounded-lg bg-neutralbg p-6 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-800 transition-transform duration-300 group-hover:scale-110">
                    <ArrowUpRight className="h-5 w-5 text-white" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-brand-900">Export Operations</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    We support the export of Ethiopian products — coffee and mineral products — to
                    international markets.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Core business areas */}
      <section className="bg-neutralbg py-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow">What We Do</p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-brand-900 sm:text-4xl">
                Core Business Areas
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESS_AREAS.map((area, i) => (
              <Reveal key={area.title} delay={i * 100}>
                <Link
                  to={`/operations/${area.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-lg bg-white p-7 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-sage-400 transition-transform duration-500 group-hover:scale-x-100" />
                  <h3 className="text-base font-bold text-brand-900 transition-colors duration-300 group-hover:text-sage-600">
                    {area.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600 transition-colors duration-300 group-hover:text-neutral-800">
                    {area.text}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-800 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights grid */}
      <section id="operations" className="bg-white py-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow">Operations &amp; Gallery</p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-brand-900 sm:text-4xl">
                Trade &amp; Supply Highlights
              </h2>
              <p className="mt-5 text-base leading-[1.7] text-neutral-600 sm:text-lg">
                A visual overview of our core import, export, and industrial material supply activities
                connecting local businesses with international markets.
              </p>
            </div>
          </Reveal>
          <div className="mt-14">
            <HighlightGrid />
          </div>
        </div>
      </section>

      {/* Why work with us */}
      <section className="bg-neutralbg py-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal direction="left" className="relative order-2 lg:order-1">
              <div className="group overflow-hidden rounded-lg shadow-xl">
                <img
                  src={IMG.aboutPort}
                  alt="Aerial view of stacked shipping containers at an international port"
                  className="h-[320px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-[420px] lg:h-[500px]"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 rounded-lg"
                  style={{ background: 'linear-gradient(rgba(0,0,0,0) 40%, rgba(0,0,0,0.72) 100%)' }}
                />
              </div>
              <div className="absolute -bottom-6 left-6 right-6 rounded-lg bg-brand-900 px-6 py-5 shadow-lg transition-transform duration-300 hover:-translate-y-1 sm:left-auto sm:right-[-1rem] sm:w-72">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-200">
                  Head Office
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-white">
                  Addis Ababa, Ethiopia &mdash; serving local industry and international partners.
                </p>
              </div>
            </Reveal>

            <Reveal direction="right" className="order-1 pt-6 lg:order-2 lg:pt-0">
              <p className="eyebrow">Why Work With Us</p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-brand-900 sm:text-4xl">
                Dependable trade, professionally handled
              </h2>
              <ul className="mt-8 space-y-5">
                {WHY_US.map((point, i) => (
                  <Reveal as="li" key={point} delay={i * 90} className="flex gap-4">
                    <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand-800">
                      <svg viewBox="0 0 12 12" className="h-3 w-3 text-white" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M2 6.5 4.5 9 10 3.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <p className="text-base leading-relaxed text-neutral-700">{point}</p>
                  </Reveal>
                ))}
              </ul>
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {[
                  { icon: Globe2, title: 'Global Reach' },
                  { icon: MapPin, title: 'Local Knowledge' },
                  { icon: Award, title: 'Quality Focus' },
                  { icon: Handshake, title: 'Reliable Partners' },
                ].map(({ icon: Icon, title }, i) => (
                  <Reveal key={title} delay={i * 80} className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand-50 text-brand-800 transition-all duration-300 hover:scale-110 hover:bg-brand-100">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-semibold text-brand-900">{title}</span>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />

      {/* Closing CTA + contact strip */}
      <section className="bg-white py-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3">
            <Reveal>
              <p className="eyebrow">Get In Touch</p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-brand-900 sm:text-4xl">
                Let&rsquo;s Build a Business Connection
              </h2>
              <p className="mt-5 text-base leading-[1.7] text-neutral-600">
                Whether you are looking for industrial raw materials, paper-production inputs,
                Ethiopian coffee, or mineral products, {COMPANY.name} welcomes opportunities to
                establish new business relationships.
              </p>
              <Link to="/contact" className="btn-outline-dark group mt-8">
                Get in Touch
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-3">
              {[
                { title: 'Head Office', lines: [headOffice.address] },
                { title: 'Phone', lines: [headOffice.phone, headOffice.mobile] },
                { title: 'Working Hours', lines: [COMPANY.hours] },
              ].map((card, i) => (
                <Reveal key={card.title} delay={i * 100}>
                  <InfoCard title={card.title} lines={card.lines} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoCard({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="h-full rounded-lg bg-neutralbg p-6 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-500">{title}</h3>
      {lines.map((line) => (
        <p key={line} className="mt-2.5 text-sm leading-relaxed text-neutral-700">
          {line}
        </p>
      ))}
    </div>
  );
}
