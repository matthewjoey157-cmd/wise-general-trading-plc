import { useState } from 'react';
import type { FormEvent } from 'react';
import { Send } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { StatusMessage } from '@/components/ContactBlocks';
import { supabase } from '@/lib/supabase';
import { IMG, SERVICE_TYPES, INCOTERMS } from '@/data/site';

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  serviceType: string;
  productDescription: string;
  quantity: string;
  destination: string;
  incoterm: string;
  targetDate: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  company: '',
  email: '',
  phone: '',
  serviceType: 'Paper Inputs',
  productDescription: '',
  quantity: '',
  destination: '',
  incoterm: 'Not sure yet',
  targetDate: '',
  message: '',
};

export default function Quote() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const update =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;

    if (!form.name.trim() || !form.email.trim() || !form.productDescription.trim()) {
      setErrorMsg('Please fill in your name, email, and a description of the products or materials.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    const { error } = await supabase.from('quote_requests').insert({
      name: form.name.trim(),
      company: form.company.trim() || null,
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      service_type: form.serviceType,
      product_description: form.productDescription.trim(),
      quantity: form.quantity.trim() || null,
      destination: form.destination.trim() || null,
      incoterm: form.incoterm === 'Not sure yet' ? null : form.incoterm,
      target_date: form.targetDate || null,
      message: form.message.trim() || null,
    });

    if (error) {
      setErrorMsg('Something went wrong while sending your request. Please try again.');
      setStatus('error');
      return;
    }

    setForm(INITIAL_FORM);
    setStatus('success');
  };

  return (
    <>
      <PageHero
        eyebrow="Request a Quote"
        title="Get a Detailed Quotation"
        subtitle="Tell us what you need to import, source, or export. We'll respond with pricing, terms, and a delivery schedule."
        image={IMG.heroPort}
        imageAlt="Aerial view of a modern shipping container port"
      />

      <section className="bg-neutralbg py-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-white p-6 shadow-md sm:p-10">
            <h2 className="text-2xl font-bold tracking-tight text-brand-900">Quote Request Form</h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              The more detail you provide, the more precise our quotation will be. Fields marked with
              an asterisk are required.
            </p>

            {status === 'success' && (
              <StatusMessage
                tone="success"
                title="Request received"
                text="Thank you. Our trade team is reviewing your request and will respond with a quotation shortly."
              />
            )}

            {status === 'error' && errorMsg && (
              <StatusMessage tone="error" title="Not sent" text={errorMsg} />
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-500">
                  1. Your Details
                </legend>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="q-name" className="form-label">
                      Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="q-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={update('name')}
                      placeholder="Your full name"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="q-company" className="form-label">
                      Company
                    </label>
                    <input
                      id="q-company"
                      type="text"
                      value={form.company}
                      onChange={update('company')}
                      placeholder="Company name"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="q-email" className="form-label">
                      Email <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="q-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={update('email')}
                      placeholder="you@company.com"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="q-phone" className="form-label">
                      Phone
                    </label>
                    <input
                      id="q-phone"
                      type="tel"
                      value={form.phone}
                      onChange={update('phone')}
                      placeholder="+251 ..."
                      className="input-field"
                    />
                  </div>
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-500">
                  2. Your Requirement
                </legend>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="q-service" className="form-label">
                      Service Type <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="q-service"
                      value={form.serviceType}
                      onChange={update('serviceType')}
                      className="input-field"
                    >
                      {SERVICE_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="q-quantity" className="form-label">
                      Quantity / Volume
                    </label>
                    <input
                      id="q-quantity"
                      type="text"
                      value={form.quantity}
                      onChange={update('quantity')}
                      placeholder="e.g. 2 x 40ft containers monthly"
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="q-product" className="form-label">
                    Product / Material Description <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="q-product"
                    required
                    rows={4}
                    value={form.productDescription}
                    onChange={update('productDescription')}
                    placeholder="Describe the materials or commodities, including grade or specification if known."
                    className="input-field resize-y"
                  />
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-500">
                  3. Logistics &amp; Timing
                </legend>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="q-destination" className="form-label">
                      Destination / Delivery City
                    </label>
                    <input
                      id="q-destination"
                      type="text"
                      value={form.destination}
                      onChange={update('destination')}
                      placeholder="e.g. Addis Ababa, or destination port"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="q-incoterm" className="form-label">
                      Preferred Trade Term
                    </label>
                    <select
                      id="q-incoterm"
                      value={form.incoterm}
                      onChange={update('incoterm')}
                      className="input-field"
                    >
                      {INCOTERMS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="q-date" className="form-label">
                      Target Date
                    </label>
                    <input
                      id="q-date"
                      type="date"
                      value={form.targetDate}
                      onChange={update('targetDate')}
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="q-message" className="form-label">
                    Additional Notes
                  </label>
                  <textarea
                    id="q-message"
                    rows={4}
                    value={form.message}
                    onChange={update('message')}
                    placeholder="Anything else we should know — packaging, certification, payment terms, or questions."
                    className="input-field resize-y"
                  />
                </div>
              </fieldset>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === 'submitting' ? 'Sending…' : 'Submit Quote Request'}
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
