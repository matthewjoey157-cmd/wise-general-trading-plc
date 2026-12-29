import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle, Building2 } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { supabase } from '@/lib/supabase';
import Reveal from '@/components/Reveal';
import { BRANCHES, INQUIRY_TYPES, mapEmbedSrc, mapLink } from '@/data/site';

export function ContactDetails() {
  return (
    <div className="space-y-6">
      {BRANCHES.map((branch, i) => (
        <Reveal key={branch.key} direction={i === 0 ? 'left' : 'right'} delay={i * 120}>
        <div className="group rounded-lg bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md bg-brand-800 transition-all duration-300 group-hover:scale-110 group-hover:bg-sage-500">
              <Building2 className="h-5 w-5 text-white" />
            </span>
            <div>
              <h3 className="text-base font-bold text-brand-900">{branch.name}</h3>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-sage-500">
                {branch.label}
              </p>
            </div>
          </div>

          <ul className="mt-5 space-y-3.5">
            <DetailRow icon={MapPin} text={`${branch.address} | ${branch.poBox}`} />
            <DetailRow icon={Phone} text={`${branch.phone} / ${branch.mobile}`} />
            <DetailRow icon={Mail} text={`${branch.email} / ${branch.email2}`} />
            {branch.key === 'addis' && <DetailRow icon={Clock} text="Mon–Fri 8:30 AM – 5:30 PM | Sat 8:30 AM – 12:30 PM | Sun Closed" />}
          </ul>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href="/quote" className="btn-outline-dark group !px-5 !py-2.5 text-xs">
              Request a Quote
            </a>
            <a
              href={`mailto:${branch.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-neutral-300 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-neutral-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-50 hover:shadow-sm"
            >
              <Mail className="h-4 w-4 transition-transform duration-300 hover:rotate-12" />
              Email This Branch
            </a>
          </div>

          <div className="mt-5 overflow-hidden rounded-lg shadow-sm ring-1 ring-black/5">
            <iframe
              title={`Map of ${branch.name}`}
              src={mapEmbedSrc(branch)}
              className="h-52 w-full border-0"
              loading="lazy"
            />
            <a
              href={mapLink(branch)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-brand-900 px-4 py-2.5 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-brand-800"
            >
              <MapPin className="h-4 w-4" />
              View on OpenStreetMap
            </a>
          </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

function DetailRow({ icon: Icon, text }: { icon: typeof MapPin; text: string }) {
  return (
    <li className="group flex items-start gap-3">
      <Icon className="mt-0.5 h-4 w-4 flex-shrink-0 text-sage-500 transition-transform duration-300 group-hover:scale-125" />
      <span className="text-sm leading-relaxed text-neutral-700">{text}</span>
    </li>
  );
}

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  inquiryType: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  company: '',
  email: '',
  phone: '',
  inquiryType: 'General Inquiry',
  message: '',
};

export function InquiryForm() {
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

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMsg('Please fill in your name, email, and message.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    const { error } = await supabase.from('contact_inquiries').insert({
      name: form.name.trim(),
      company: form.company.trim() || null,
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      inquiry_type: form.inquiryType,
      message: form.message.trim(),
    });

    if (error) {
      setErrorMsg('Something went wrong while sending your message. Please try again.');
      setStatus('error');
      return;
    }

    setForm(INITIAL_FORM);
    setStatus('success');
  };

  return (
    <div className="rounded-lg bg-white p-6 shadow-md transition-shadow duration-300 hover:shadow-lg sm:p-8">
      <h3 className="text-xl font-bold text-brand-900">Send an Inquiry</h3>
      <p className="mt-2 text-sm leading-relaxed text-neutral-600">
        Tell us about your supply or export requirement and our team will get back to you.
      </p>

      {status === 'success' && (
        <StatusMessage
          tone="success"
          title="Message sent"
          text="Thank you for reaching out. Our team will respond shortly."
        />
      )}

      {status === 'error' && errorMsg && <StatusMessage tone="error" title="Not sent" text={errorMsg} />}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="inq-name" className="form-label">
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="inq-name"
              type="text"
              required
              value={form.name}
              onChange={update('name')}
              placeholder="Your full name"
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="inq-company" className="form-label">
              Company Name
            </label>
            <input
              id="inq-company"
              type="text"
              value={form.company}
              onChange={update('company')}
              placeholder="Company name"
              className="input-field"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="inq-email" className="form-label">
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              id="inq-email"
              type="email"
              required
              value={form.email}
              onChange={update('email')}
              placeholder="you@company.com"
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="inq-phone" className="form-label">
              Phone Number
            </label>
            <input
              id="inq-phone"
              type="tel"
              value={form.phone}
              onChange={update('phone')}
              placeholder="+251 ..."
              className="input-field"
            />
          </div>
        </div>

        <div>
          <label htmlFor="inq-type" className="form-label">
            Inquiry Type
          </label>
          <select id="inq-type" value={form.inquiryType} onChange={update('inquiryType')} className="input-field">
            {INQUIRY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="inq-message" className="form-label">
            Message <span className="text-red-600">*</span>
          </label>
          <textarea
            id="inq-message"
            required
            rows={5}
            value={form.message}
            onChange={update('message')}
            placeholder="Describe the materials, products, or trading requirements you are interested in."
            className="input-field resize-y"
          />
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === 'submitting' ? 'Sending…' : 'Send Inquiry'}
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}

export function StatusMessage({
  tone,
  title,
  text,
}: {
  tone: 'success' | 'error';
  title: string;
  text: string;
}) {
  const success = tone === 'success';
  return (
    <div
      className={`animate-fade-up mt-5 flex items-start gap-3 rounded-md border p-4 ${
        success ? 'border-brand-200 bg-brand-50' : 'border-red-200 bg-red-50'
      }`}
    >
      {success ? (
        <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-600" />
      ) : (
        <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-600" />
      )}
      <div>
        <p className={`text-sm font-semibold ${success ? 'text-brand-900' : 'text-red-900'}`}>
          {title}
        </p>
        <p className={`mt-0.5 text-sm ${success ? 'text-neutral-600' : 'text-red-800'}`}>{text}</p>
      </div>
    </div>
  );
}
