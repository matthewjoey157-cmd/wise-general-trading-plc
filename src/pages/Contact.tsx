import { ContactDetails, InquiryForm } from '@/components/ContactBlocks';
import PageHero from '@/components/PageHero';
import { CtaBanner } from '@/components/Shared';
import Reveal from '@/components/Reveal';
import { IMG } from '@/data/site';

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Our Branches"
        title="Contact Details"
        subtitle="Whether you are interested in industrial raw materials, paper-production inputs, Ethiopian coffee, or mineral products, our team welcomes your inquiries."
        image={IMG.ctaShip}
        imageAlt="Cargo ship transporting containers at sea"
      />

      <section className="bg-neutralbg py-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow">Contact Details</p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-brand-900 sm:text-4xl">
                Get in touch
              </h2>
              <p className="mt-5 text-base leading-[1.7] text-neutral-600 sm:text-lg">
                Get in touch to discuss potential business opportunities and trading requirements. We
                look forward to hearing from you and exploring opportunities for business cooperation.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <ContactDetails />
            <Reveal direction="right" delay={150}>
              <div className="scroll-mt-28">
                <InquiryForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Need Pricing Instead?"
        heading="Request a Detailed Quotation"
        body="For materials, volumes, and destinations you already know, the Request a Quote page gives us everything needed to prepare a landed-cost quotation."
      />
    </>
  );
}
