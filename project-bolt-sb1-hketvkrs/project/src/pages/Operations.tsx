import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import PageHero, { CtaRow } from '@/components/PageHero';
import { CtaBanner } from '@/components/Shared';
import { OPERATIONS, SERVICE_AREAS, IMG } from '@/data/site';

export default function Operations() {
  return (
    <>
      <PageHero
        eyebrow="Our Operations"
        title="Our Services"
        subtitle="Comprehensive Trading and Industrial Supply Solutions."
        image={IMG.heroPort}
        imageAlt="Aerial view of a modern shipping container port"
      />

      <section className="bg-white py-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow">Service Areas</p>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-brand-900 sm:text-4xl">
              What we do
            </h2>
            <p className="mt-5 text-base leading-[1.7] text-neutral-600 sm:text-lg">
              Wise General Trading PLC engages in diversified import, export, and industrial supply
              activities designed to connect business requirements with relevant products and
              resources. Our services cover paper-production materials, industrial raw materials,
              Ethiopian coffee, and mineral products.
            </p>
          </div>

          <div className="mt-14 space-y-8">
            {SERVICE_AREAS.map((svc, i) => (
              <article
                key={svc.title}
                className={`grid items-center gap-0 overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5 md:grid-cols-5 ${
                  i % 2 === 1 ? 'md:[direction:rtl]' : ''
                }`}
              >
                <div className="h-56 md:col-span-2 md:h-72 md:[direction:ltr]">
                  <img
                    src={svc.image}
                    alt={`${svc.title} — ${svc.subheading}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-7 md:col-span-3 md:p-10 md:[direction:ltr]">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-500">
                    {svc.subheading}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-brand-900 sm:text-2xl">{svc.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                    {svc.text}
                  </p>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {svc.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-neutral-700">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-700" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/operations/${svc.operationSlug}`}
                    className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-brand-800 transition-colors hover:text-brand-600"
                  >
                    View Operation
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our approach */}
      <section className="bg-neutralbg py-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow">Our Approach</p>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-brand-900 sm:text-4xl">
              How every engagement works
            </h2>
          </div>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: '01',
                title: 'Understand Requirements',
                text: 'Identify product and business needs with the customer.',
              },
              {
                step: '02',
                title: 'Source',
                text: 'Explore suitable suppliers and product sources.',
              },
              {
                step: '03',
                title: 'Coordinate',
                text: 'Facilitate communication and trade arrangements.',
              },
              {
                step: '04',
                title: 'Support Supply & Trade',
                text: 'Support the relevant import or export process through to delivery.',
              },
            ].map((p) => (
              <li key={p.step} className="rounded-lg bg-white p-7 shadow-sm ring-1 ring-black/5">
                <span className="text-4xl font-extrabold tracking-tight text-brand-200">{p.step}</span>
                <h3 className="mt-3 text-base font-bold text-brand-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Operations & highlights grid */}
      <section className="bg-white py-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
                  className="h-72 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{ background: 'linear-gradient(rgba(0,0,0,0) 45%, rgba(0,0,0,0.72) 100%)' }}
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="text-base font-semibold leading-snug text-white">{op.title}</h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-white/75">
                    {op.eyebrow}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-200 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <CtaRow quoteLabel="Request a Quote" />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
