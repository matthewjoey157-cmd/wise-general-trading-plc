import { Link } from 'react-router-dom';
import {
  Globe2,
  MapPin,
  Award,
  Handshake,
  FileText,
  ShieldCheck,
  Ship,
  Users,
  Target,
  Eye,
} from 'lucide-react';
import PageHero, { CtaRow } from '@/components/PageHero';
import { CtaBanner } from '@/components/Shared';
import Reveal from '@/components/Reveal';
import { IMG, COMPANY } from '@/data/site';

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Reliability',
    text: 'We do what we say we will do. Quotations are honored, timelines are managed, and problems are surfaced early rather than explained late.',
  },
  {
    icon: Award,
    title: 'Quality Discipline',
    text: 'From supplier vetting to arrival inspection, quality is checked at every stage so what was ordered is what arrives.',
  },
  {
    icon: Handshake,
    title: 'Partnership',
    text: 'We aim for repeat business, not one-off deals. That means fair terms with suppliers and honest advice to clients.',
  },
  {
    icon: Globe2,
    title: 'Global Outlook, Local Grounding',
    text: 'We operate to international trade standards while understanding Ethiopian regulations, corridors, and business practice from the inside.',
  },
];

const CAPABILITIES = [
  {
    icon: FileText,
    title: 'Trade Documentation',
    text: 'Import and export documentation, permits, certificates of origin, and customs declarations prepared accurately and on time.',
  },
  {
    icon: Ship,
    title: 'Logistics Coordination',
    text: 'Sea, air, and land freight coordinated end to end, including corridor haulage between port and premises.',
  },
  {
    icon: Users,
    title: 'Supplier & Buyer Networks',
    text: 'Working relationships with international suppliers and vetted international buyers across our trading categories.',
  },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Trade, Done Properly"
        subtitle="Who we are, what we stand for, and how we work with manufacturers, producers, and international partners."
        image={IMG.aboutPort}
        imageAlt="Aerial view of stacked shipping containers at an international port"
      />

      {/* Who we are */}
      <section className="bg-white py-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            <Reveal className="lg:col-span-3">
              <p className="eyebrow">Who We Are</p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-brand-900 sm:text-4xl">
                An Ethiopian trading company built for dependable supply
              </h2>
              <div className="mt-6 space-y-5 text-base leading-[1.7] text-neutral-600 sm:text-lg">
                <p>
                  {COMPANY.name} is an import, export, and industrial material supply company based
                  in Addis Ababa, Ethiopia. Our work sits at the junction of two needs: Ethiopian
                  manufacturers who need reliable inputs delivered on schedule, and international
                  buyers who need a trustworthy source for Ethiopian commodities.
                </p>
                <p>
                  On the import side, we supply paper production inputs and industrial raw materials
                  to factories and processors across the country &mdash; managing sourcing,
                  international payment, freight, customs, and inland delivery as one accountable
                  service. On the export side, we organize mineral export operations from Ethiopia to
                  international markets, working with licensed producers and coordinating grading,
                  permitting, and shipment.
                </p>
                <p>
                  Behind both is the same operating discipline: know the specification before
                  ordering, vet the counterparty before committing, document properly the first time,
                  and keep the client informed at every stage of the chain.
                </p>
              </div>

              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <Reveal direction="left" delay={100}>
                  <div className="h-full rounded-lg bg-neutralbg p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <Target className="h-6 w-6 text-brand-800" />
                    <h3 className="mt-3 text-base font-bold text-brand-900">Our Mission</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      To connect Ethiopian industry with global markets through dependable sourcing,
                      disciplined logistics, and honest commercial relationships &mdash; delivering
                      materials and commodities at the quality, cost, and time our clients plan around.
                    </p>
                  </div>
                </Reveal>
                <Reveal direction="right" delay={200}>
                  <div className="h-full rounded-lg bg-neutralbg p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <Eye className="h-6 w-6 text-brand-800" />
                    <h3 className="mt-3 text-base font-bold text-brand-900">Our Vision</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      To be the trading partner Ethiopian manufacturers and international buyers reach
                      for first &mdash; known across the region for reliability, quality coordination,
                      and straight dealing in every transaction.
                    </p>
                  </div>
                </Reveal>
              </div>
            </Reveal>

            <Reveal direction="right" delay={150} className="lg:col-span-2">
              <div className="sticky top-28 space-y-6">
                <div className="rounded-lg bg-brand-900 p-7 text-white">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-200">
                    At a Glance
                  </h3>
                  <ul className="mt-5 space-y-4 text-sm leading-relaxed">
                    <li className="flex gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-300" />
                      <span>Head office in Addis Ababa; regional branch in Adama.</span>
                    </li>
                    <li className="flex gap-3">
                      <Globe2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-300" />
                      <span>Import and export operations across international trade corridors.</span>
                    </li>
                    <li className="flex gap-3">
                      <Ship className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-300" />
                      <span>Sea, air, and land freight coordination under recognized trade terms.</span>
                    </li>
                    <li className="flex gap-3">
                      <Handshake className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-300" />
                      <span>Single-point accountability from sourcing to delivered consignment.</span>
                    </li>
                  </ul>
                </div>
                <div className="rounded-lg bg-neutralbg p-7">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-sage-500">
                    Working With Us
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                    Most engagements start with a short conversation about your materials, volumes,
                    and timelines. From there we prepare a clear quotation with landed costs before
                    anything is committed.
                  </p>
                  <Link
                    to="/quote"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-brand-800 transition-colors hover:text-brand-600"
                  >
                    Request a Quote
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-neutralbg py-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow">How We Work</p>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-brand-900 sm:text-4xl">
              Values that hold a supply chain together
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 90}>
                <div className="group h-full rounded-lg bg-white p-7 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-800 transition-all duration-300 group-hover:scale-110 group-hover:bg-sage-500">
                    <Icon className="h-5 w-5 text-white" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-brand-900 transition-colors duration-300 group-hover:text-sage-600">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-white py-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow">Capabilities</p>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-brand-900 sm:text-4xl">
              What we bring to every engagement
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {CAPABILITIES.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 100} direction="up">
                <div className="group flex h-full gap-5 rounded-lg border border-neutral-200 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-md bg-brand-50 text-brand-800 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-brand-900">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <CtaRow quoteLabel="Request a Quote" />
        </div>
      </section>

      <CtaBanner
        eyebrow="Work With Us"
        heading="Let's Discuss Your Trade Requirement"
        body="From paper production inputs to mineral exports, our team is ready to review your requirement and prepare a clear, landed-cost quotation."
      />
    </>
  );
}
