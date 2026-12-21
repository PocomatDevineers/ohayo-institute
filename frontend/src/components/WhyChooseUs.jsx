import {
  User,
  GraduationCap,
  FileText,
  Globe,
  MessageCircle,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";

const REASONS = [
  {
    icon: User,
    title: 'Personal Guidance',
    description:
      'Receive individual support to understand your study options, goals, and preparation for Japan.',
  },
  {
    icon: GraduationCap,
    title: 'Japanese Language Classes',
    description:
      'Build your Japanese language skills through structured lessons and practical learning.',
  },
  {
    icon: FileText,
    title: 'Document Support',
    description:
      'Get organized guidance for preparing and reviewing your study-related documents.',
  },
  {
    icon: Globe,
    title: 'Study in Japan',
    description:
      'Explore educational opportunities and learn about the process of studying in Japan.',
  },
  {
    icon: MessageCircle,
    title: 'Interview Preparation',
    description:
      'Prepare for important interviews with practice, guidance, and clear communication.',
  },
  {
    icon: HeartHandshake,
    title: 'Student-Focused Support',
    description:
      'We aim to make your learning and preparation journey clear, supportive, and organized.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section bg-ivory px-10" id="why">
      <div className="container">
        <div className="section__head">
          <span className="section__eyebrow">Why Ohayo</span>

          <h2 className="section__title">
            A Trusted Partner for
            <span className="block text-red">Your Japan Journey</span>
          </h2>

          <p className="section__subtitle">
            From language learning to study preparation,
            we help you take the next step with confidence.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason, index) => {
            const ReasonIcon = reason.icon;
            return (
              <li
                key={reason.title}
                className="premium-card group relative overflow-hidden p-7 sm:p-8"
              >
                <div
                  className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl ${
                    index === 0
                      ? 'bg-red text-white'
                      : 'bg-ivory text-navy'
                  }`}
                >
                  <ReasonIcon className="h-6 w-6" strokeWidth={1.75} />
                </div>

                <h3 className="font-display text-xl font-bold tracking-tight text-navy">
                  {reason.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {reason.description}
                </p>

                <div className="mt-6 h-px w-full bg-border" />

                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red">
                  Learn with confidence
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}