import { Link } from 'react-router-dom';
import { ArrowDownLeft, ArrowUpRight, Mail, ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { CtaBanner } from '@/components/Shared';
import Reveal from '@/components/Reveal';
import { PRODUCT_CATEGORIES, IMG } from '@/data/site';

export default function Products() {
  return (
    <>
      <PageHero
        eyebrow="Our Products"
        title="Industrial Materials and Ethiopian Products for Global Trade"
        subtitle="Imported industrial inputs and exported Ethiopian products, organized around clear categories."
        image={IMG.warehouseWide}
        imageAlt="Industrial warehouse with organized materials"
      />

      <section className="bg-white py-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow">Product Portfolio</p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-brand-900 sm:text-4xl">
                What we trade in
              </h2>
              <p className="mt-5 text-base leading-[1.7] text-neutral-600 sm:text-lg">
                Wise General Trading PLC is involved in the importation, supply, and export of different
                product categories serving industrial and international trading requirements. Our
                product portfolio is organized around imported industrial inputs and exported Ethiopian
                products.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {PRODUCT_CATEGORIES.map((cat, i) => (
              <Reveal key={cat.title} direction={i % 2 === 0 ? 'left' : 'right'} delay={(i % 2) * 100}>
                <article className="group h-full overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={cat.image}
                      alt={`${cat.title} — product category`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{ background: 'linear-gradient(rgba(0,0,0,0) 40%, rgba(0,0,0,0.72) 100%)' }}
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand-900 shadow-sm transition-transform duration-300 group-hover:scale-105">
                      {cat.direction === 'import' ? (
                        <>
                          <ArrowDownLeft className="h-3.5 w-3.5" />
                          Imported &amp; Supplied
                        </>
                      ) : (
                        <>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                          Exported
                        </>
                      )}
                    </span>
                    <h3 className="absolute inset-x-0 bottom-0 p-5 text-xl font-bold text-white">
                      {cat.title}
                    </h3>
                  </div>
                  <div className="flex items-start justify-between gap-4 p-6">
                    <p className="text-sm leading-relaxed text-neutral-600">{cat.description}</p>
                    <Link
                      to="/contact"
                      aria-label={`Inquire about ${cat.title}`}
                      className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-800 transition-all duration-300 hover:scale-110 hover:bg-brand-800 hover:text-white"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal direction="scale" className="mt-16 block">
            <div className="rounded-lg bg-neutralbg p-8 text-center transition-shadow duration-300 hover:shadow-lg sm:p-10">
            <h3 className="text-2xl font-bold tracking-tight text-brand-900">
              Interested in Our Products?
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-neutral-600">
              For product information, availability, specifications, and business inquiries, please
              contact Wise General Trading PLC.
            </p>
            <Link to="/contact" className="btn-primary group mt-7">
              <Mail className="h-4 w-4" />
              Request Product Information
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        eyebrow="Work With Us"
        heading="Interested in Our Supply or Export Capabilities?"
        body="Contact Wise General Trading PLC to discuss paper production materials, industrial raw material importation, Ethiopian coffee, or mineral export opportunities."
      />
    </>
  );
}
