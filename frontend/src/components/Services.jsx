
import { Link } from 'react-router-dom';
import { Icon } from './UI/Icon.jsx';
import { useServices } from '../hooks/queries/useInstituteQueries';

const SERVICE_ICONS = {
  documentation: 'fileText',
  'language-class': 'bookOpen',
  'visa-processing': 'clipboardCheck',
  counseling: 'messageCircle',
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
  const {
    data: servicesList = [],
    isLoading,
    isError,
  } = useServices();

  return (
    <section className="section bg-ivory" id="services">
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

        {isLoading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <ServiceSkeleton key={index} />
            ))}
          </div>
        ) : isError ? (
          <div className="rounded-2xl border border-border bg-white p-10 text-center">
            <p className="font-semibold text-navy">
              Unable to load services right now.
            </p>
            <p className="mt-2 text-sm text-muted">
              Please try again later.
            </p>
          </div>
        ) : servicesList.length === 0 ? (
          <div className="rounded-2xl border border-border bg-white p-10 text-center">
            <p className="font-semibold text-navy">
              Services will be available soon.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {servicesList.map((service) => {
              const icon =
                SERVICE_ICONS[service.slug] || 'graduationCap';

              return (
                <article
                  key={service.slug}
                  className="premium-card group flex flex-col p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ivory text-red transition group-hover:bg-red group-hover:text-white">
                    <Icon name={icon} size="lg" />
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
                    <Icon
                      name="arrowRight"
                      size="sm"
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
