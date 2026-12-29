import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-neutralbg pt-20">
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <p className="eyebrow justify-center">Page Not Found</p>
        <h1 className="mt-5 text-4xl font-bold tracking-tight text-brand-900 sm:text-5xl">
          This page doesn't exist
        </h1>
        <p className="mt-5 text-base leading-relaxed text-neutral-600 sm:text-lg">
          The page you're looking for may have moved or the address may be incorrect. Try one of the
          links below, or head back to the homepage.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <Link to="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link to="/operations" className="btn-outline-dark">
            Explore Our Operations
          </Link>
        </div>
      </div>
    </section>
  );
}
