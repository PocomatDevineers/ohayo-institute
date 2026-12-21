import { Link } from 'react-router-dom';
import {
  FileText,
  BookOpen,
  ClipboardCheck,
  MessageCircle,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';
import { services } from '../data/services.js';

const SERVICE_ICONS = {
  documentation: FileText,
  'language-class': BookOpen,
  'visa-processing': ClipboardCheck,
  counseling: MessageCircle,
};

function ServiceSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-white p-7">
      <div className="h-12 w-12 animate-pulse rounded-xl bg-ivory" />
      <div className="mt-6 h-5 w-3/4 animate-pulse rounded bg-ivory" />
      <div className="mt-4 h-4 w-full animate-pulse rounded bg-ivory" />
      <div className="mt-2 h-4 w-2/3 animate-pulse rounded bg-ivory" />
    </div>
  );
}

export default function Services() {
  return (
    <section className="section bg-ivory px-5 md:px-10" id="services">
      <div className="container">
        <div className="section__head">
          <span className="section__eyebrow">What We Offer</span>

          <h2 className="section__title">
            Services for Your
            <span className="block text-red">Study Journey</span>
          </h2>

          <p className="section__subtitle">
            Explore the support and services available
            as you prepare to study in Japan.
          </p>
        </div>

        {/* Centered flex layout so incomplete rows stay centered */}
        <div className="flex flex-wrap justify-center gap-5">
          {services.map((service) => {
            const ServiceIcon =
              SERVICE_ICONS[service.slug] || GraduationCap;

            return (
              <article
                key={service.slug}
                className="premium-card group flex w-full flex-col items-center p-7 text-center sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.8335rem)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ivory text-red transition group-hover:bg-red group-hover:text-white">
                  <ServiceIcon className="h-6 w-6" strokeWidth={1.75} />
                </div>

                <h3 className="mt-6 font-display text-lg font-bold text-navy">
                  {service.title || service.name}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-muted">
                  {service.shortBody ||
                    service.shortDescription ||
                    service.description}
                </p>

                <Link
                  to={`/services/${service.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-red"
                >
                  Explore Service
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}