import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import PageHero, { CtaRow } from '@/components/PageHero';
import { CtaBanner } from '@/components/Shared';
import { OPERATIONS, getOperation } from '@/data/site';
import NotFound from '@/pages/NotFound';

export default function OperationDetail() {
  const { slug } = useParams<{ slug: string }>();
  const op = slug ? getOperation(slug) : undefined;

  if (!op) return <NotFound />;

  const idx = OPERATIONS.findIndex((o) => o.slug === op.slug);
  const prev = OPERATIONS[(idx - 1 + OPERATIONS.length) % OPERATIONS.length];
  const next = OPERATIONS[(idx + 1) % OPERATIONS.length];

  return (
    <>
      <PageHero
        eyebrow={op.eyebrow}
        title={op.title}
        subtitle={op.summary}
        image={op.image}
        imageAlt={`${op.title} — ${op.eyebrow}`}
      />

      <section className="bg-white py-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/operations"
            className="inline-flex items-center gap-2 text-sm font-medium text-sage-500 transition-colors hover:text-brand-800"
          >
            <ArrowLeft className="h-4 w-4" />
            All Operations
          </Link>

          <div className="mt-10 grid gap-14 lg:grid-cols-5 lg:gap-16">
            <div className="lg:col-span-3">
              <p className="eyebrow">Overview</p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-brand-900 sm:text-4xl">
                What this operation covers
              </h2>
              <div className="mt-6 space-y-5 text-base leading-[1.7] text-neutral-600 sm:text-lg">
                {op.intro.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>

              <h3 className="mt-12 text-2xl font-bold tracking-tight text-brand-900">
                Our offering
              </h3>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {op.offerings.map((o) => (
                  <div
                    key={o.title}
                    className="rounded-lg border border-neutral-200 p-6 transition-shadow duration-300 hover:shadow-md"
                  >
                    <h4 className="text-base font-bold text-brand-900">{o.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{o.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-2">
              <div className="sticky top-28 space-y-6">
                <div className="rounded-lg bg-brand-900 p-7 text-white">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-200">
                    Who It's For
                  </h3>
                  <ul className="mt-5 space-y-3.5">
                    {op.whoFor.map((w) => (
                      <li key={w} className="flex gap-3 text-sm leading-relaxed">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-300" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="/quote"
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-brand-900 transition-colors hover:bg-brand-100"
                  >
                    Request a Quote
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="rounded-lg bg-neutralbg p-7">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-sage-500">
                    Other Operations
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {OPERATIONS.filter((o) => o.slug !== op.slug)
                      .slice(0, 4)
                      .map((o) => (
                        <li key={o.slug}>
                          <Link
                            to={`/operations/${o.slug}`}
                            className="text-sm text-neutral-700 transition-colors hover:text-brand-800"
                          >
                            {o.title}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-neutralbg py-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow">How We Work</p>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-brand-900 sm:text-4xl">
              Our process
            </h2>
          </div>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {op.process.map((p) => (
              <li key={p.step} className="relative rounded-lg bg-white p-7 shadow-sm ring-1 ring-black/5">
                <span className="text-4xl font-extrabold tracking-tight text-brand-200">{p.step}</span>
                <h3 className="mt-3 text-base font-bold text-brand-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Prev / next navigation */}
      <section className="bg-white py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <Link
            to={`/operations/${prev.slug}`}
            className="group inline-flex items-center gap-3 text-sm font-semibold text-brand-900"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
            <span>
              <span className="block text-xs font-medium uppercase tracking-widest text-sage-500">
                Previous
              </span>
              {prev.title}
            </span>
          </Link>
          <Link
            to={`/operations/${next.slug}`}
            className="group inline-flex items-center gap-3 text-right text-sm font-semibold text-brand-900"
          >
            <span>
              <span className="block text-xs font-medium uppercase tracking-widest text-sage-500">
                Next
              </span>
              {next.title}
            </span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>

      <CtaBanner
        eyebrow={`Work With Us — ${op.title}`}
        heading="Ready to Discuss Your Requirement?"
        body={`Tell us about your ${op.title.toLowerCase()} needs and our team will prepare a clear, landed-cost quotation.`}
        image={op.image}
        imageAlt={`${op.title} — ${op.eyebrow}`}
      />
      <div className="hidden">
        <CtaRow quoteLabel="Request a Quote" />
      </div>
    </>
  );
}
