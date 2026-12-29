import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  children,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[380px] items-end overflow-hidden lg:min-h-[460px]">
      <div
        className="animate-hero-zoom absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${image}')` }}
        role="img"
        aria-label={imageAlt}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(rgba(0,0,0,0) 0%, rgba(0,0,0,0.72) 100%)' }}
      />
      <div className="animate-fade-in absolute inset-0 bg-black/40" />

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 pt-40 sm:px-6 lg:px-8">
        <p className="eyebrow-light animate-fade-up" style={{ animationDelay: '150ms' }}>
          {eyebrow}
        </p>
        <h1
          className="animate-fade-up mt-4 max-w-3xl text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl"
          style={{ animationDelay: '320ms' }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="animate-fade-up mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
            style={{ animationDelay: '500ms' }}
          >
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

export function CtaRow({ quoteLabel = 'Request a Quote' }: { quoteLabel?: string }) {
  return (
    <div className="mt-8 flex flex-col gap-4 sm:flex-row">
      <a href="/quote" className="btn-primary group">
        {quoteLabel}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </a>
      <a href="/contact" className="btn-outline-light">
        Contact Our Team
      </a>
    </div>
  );
}
