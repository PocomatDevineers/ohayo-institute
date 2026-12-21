import { Building, MapPin, Globe } from "lucide-react";

const MILESTONES = [
  {
    number: '01',
    icon: Building,
    title: 'Established in 2015',
    description:
      'Ohayo Educational Institute began its journey of supporting students interested in studying in Japan.',
  },
  {
    number: '02',
    icon: MapPin,
    title: 'Based in Pokhara',
    description:
      'Our institute is located in Newroad, Pokhara-9, Kaski, Nepal.',
  },
  {
    number: '03',
    icon: Globe,
    title: 'Connected with Japan',
    description:
      'We continue to build educational connections and guide students toward opportunities in Japan.',
  },
];

export default function Journey() {
  return (
    <section className="section bg-white px-10" id="journey">
      <div className="container">
        <div className="section__head">
          <span className="section__eyebrow">Our Story</span>

          <h2 className="section__title">
            A Journey Built on
            <span className="block text-red">Education and Trust</span>
          </h2>

          <p className="section__subtitle">
            Since 2015, our focus has been helping students
            prepare for their educational journey in Japan.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-6 top-8 hidden h-[calc(100%-4rem)] w-px bg-border md:block md:left-1/2" />

          <div className="space-y-6">
            {MILESTONES.map((item, index) => {
              const MilestoneIcon = item.icon;
              return (
                <article
                  key={item.number}
                  className={`relative grid items-center gap-6 rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 md:grid-cols-2 ${
                    index % 2 === 1
                      ? 'md:[&>*:first-child]:order-2'
                      : ''
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ivory text-red">
                      <MilestoneIcon className="h-6 w-6" strokeWidth={1.75} />
                    </div>

                    <div>
                      <span className="text-xs font-bold tracking-[0.15em] text-gold">
                        MILESTONE {item.number}
                      </span>

                      <h3 className="mt-2 font-display text-xl font-bold text-navy sm:text-2xl">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="hidden items-center justify-center md:flex">
                    <span className="font-display text-7xl font-extrabold tracking-tight text-ivory">
                      {item.number}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}