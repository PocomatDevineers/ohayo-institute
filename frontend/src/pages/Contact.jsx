
import { useState } from 'react';
import {
  useServices,
  useSubmitContact,
} from '../hooks/queries/useInstituteQueries';

const CONTACT_INFO = [
  {
    title: 'Call our office',
    description: 'Speak directly with our team.',
    value: '061-543036',
    secondary: '+977-9846037291',
    href: 'tel:+9779846037291',
    icon: 'phone',
  },
  {
    title: 'Email us',
    description: 'Send us your questions anytime.',
    value: 'ohayoedu@gmail.com',
    href: 'mailto:ohayoedu@gmail.com',
    icon: 'mail',
  },
  {
    title: 'Visit our office',
    description: 'We would be happy to meet you.',
    value: 'Newroad-9, Pokhara',
    secondary: 'Kaski, Nepal',
    href: 'https://maps.google.com/?q=Ohayo+Educational+Institute+Pokhara',
    icon: 'location',
  },
];

const OFFICE_HOURS = [
  { day: 'Sunday – Friday', time: '7:00 AM – 5:00 PM' },
  { day: 'Saturday', time: 'Closed' },
];

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  topic: '',
  message: '',
};

function ContactIcon({ name, size = 21 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  const paths = {
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    message: (
      <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8v.5Z" />
    ),
  };

  return <svg {...common}>{paths[name] || paths.message}</svg>;
}

function SectionLabel({ children }) {
  return (
    <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-red-700">
      {children}
    </span>
  );
}

function ContactCard({ item }) {
  return (
    <a
      href={item.href}
      target={item.icon === 'location' ? '_blank' : undefined}
      rel={item.icon === 'location' ? 'noreferrer' : undefined}
      className="group flex gap-4 rounded-lg border border-gray-200 bg-white p-5 transition hover:border-red-200"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-700 transition group-hover:bg-red-50 group-hover:text-red-700">
        <ContactIcon name={item.icon} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-gray-900">
          {item.title}
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          {item.description}
        </p>

        <strong className="mt-3 block break-words text-sm font-semibold text-gray-800">
          {item.value}
        </strong>

        {item.secondary && (
          <span className="mt-1 block text-sm text-gray-500">
            {item.secondary}
          </span>
        )}
      </div>

      <div className="pt-1 text-gray-400 transition group-hover:text-red-700">
        <ContactIcon name="arrow" size={18} />
      </div>
    </a>
  );
}

export default function Contact() {
  const servicesQuery = useServices();
  const contactMutation = useSubmitContact();

  const [form, setForm] = useState(INITIAL_FORM);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const services =
    servicesQuery.data?.data?.data ??
    servicesQuery.data?.data ??
    [];

  const serviceOptions = Array.isArray(services)
    ? services
    : [];

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10);

      setForm((previous) => ({
        ...previous,
        phone: digitsOnly,
      }));

      return;
    }

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSuccessMessage('');
    setErrorMessage('');

    if (!/^\d{10}$/.test(form.phone)) {
      setErrorMessage(
        'Please enter a valid 10-digit phone number.'
      );
      return;
    }

    const payload = {
      name: `${form.firstName.trim()} ${form.lastName.trim()}`.trim(),
      email: form.email.trim(),
      phone: form.phone,
      service: form.topic,
      message: form.message.trim(),
    };

    try {
      await contactMutation.mutateAsync(payload);

      setSuccessMessage(
        'Thank you for contacting Ohayo. Our team will get back to you soon.'
      );

      setForm(INITIAL_FORM);
    } catch (error) {
      // Display detailed validation errors from backend
      const errors = error?.response?.data?.errors;
      if (errors && Object.keys(errors).length > 0) {
        // Show first field validation error
        const firstErrorKey = Object.keys(errors)[0];
        setErrorMessage(errors[firstErrorKey]);
      } else {
        setErrorMessage(
          error?.response?.data?.message ||
            error?.message ||
            'Something went wrong. Please try again.'
        );
      }
    }
  };

  const inputClass =
    'w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-red-600 focus:ring-1 focus:ring-red-600';

  const labelClass =
    'mb-2 block text-sm font-medium text-gray-700';

  return (
    <main className="bg-white text-gray-800">

      {/* Hero Section */}
      <section className="border-b border-gray-200 bg-gray-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:px-8 md:py-24">

          <div>
            <SectionLabel>Contact Ohayo</SectionLabel>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 md:text-5xl">
              Your journey to
              <br />
              <span className="text-red-700">
                Japan starts here.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-gray-600">
              Planning to study in Japan? Have questions about
              courses, applications, or your future? Our team is
              ready to guide you through every step.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact-form"
                className="inline-flex items-center gap-2 rounded-md bg-red-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-800"
              >
                Talk to our team
                <ContactIcon name="arrow" size={17} />
              </a>

              <a
                href="tel:+9779846037291"
                className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-gray-400 hover:bg-gray-100"
              >
                <ContactIcon name="phone" size={17} />
                Call us directly
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-7 md:p-9">
            <div className="flex items-center gap-2 text-sm font-semibold text-red-700">
              <span className="h-2 w-2 rounded-full bg-red-700" />
              We are here to help
            </div>

            <h2 className="mt-5 text-2xl font-bold text-gray-900">
              Let's make your plan happen.
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-600">
              Get clear guidance about studying in Japan,
              choosing the right course, and preparing your
              application.
            </p>

            <div className="my-6 border-t border-gray-200" />

            <h3 className="mb-4 text-sm font-semibold text-gray-900">
              Office hours
            </h3>

            <div className="space-y-4">
              {OFFICE_HOURS.map((item) => (
                <div
                  key={item.day}
                  className="flex justify-between gap-4 text-sm"
                >
                  <span className="text-gray-600">
                    {item.day}
                  </span>
                  <span className="font-medium text-gray-900">
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <div className="mb-10 max-w-xl">
            <SectionLabel>Get in touch</SectionLabel>

            <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              We’re just a message away.
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600">
              Choose the easiest way to reach us. Whether you
              prefer a phone call, email, or visiting our office,
              we’re happy to assist.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CONTACT_INFO.map((item) => (
              <ContactCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section
        id="contact-form"
        className="border-y border-gray-200 bg-gray-50 py-16 md:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-5 md:px-8">

          <div className="md:col-span-2">
            <SectionLabel>Send an enquiry</SectionLabel>

            <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              Tell us what you’re looking for.
            </h2>

            <p className="mt-5 text-base leading-7 text-gray-600">
              Fill out the form with your details and questions.
              Our team will review your enquiry and contact you
              with the information you need.
            </p>

            <div className="mt-8 flex gap-4 rounded-lg border border-gray-200 bg-white p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-gray-100 text-gray-700">
                <ContactIcon name="clock" size={20} />
              </div>

              <div>
                <h3 className="font-semibold text-gray-900">
                  Personal guidance
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  We’ll help you understand your options and
                  the next steps for your Japan study journey.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-6 md:col-span-3 md:p-8">

            <div className="mb-7 border-b border-gray-200 pb-5">
              <h3 className="text-xl font-bold text-gray-900">
                Send us a message
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Fields marked with * are required.
              </p>
            </div>

            {successMessage && (
              <div
                className="mb-5 flex gap-3 rounded-md border border-green-200 bg-green-50 p-4 text-sm text-green-800"
                role="status"
              >
                <ContactIcon name="check" size={18} />
                <span>{successMessage}</span>
              </div>
            )}

            {errorMessage && (
              <div
                className="mb-5 flex gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                role="alert"
              >
                <ContactIcon name="message" size={18} />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">

                {/* First Name */}
                <div>
                  <label
                    htmlFor="contact-firstName"
                    className={labelClass}
                  >
                    First name <span className="text-red-600">*</span>
                  </label>

                  <input
                    id="contact-firstName"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    placeholder="Your first name"
                    value={form.firstName}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </div>

                {/* Last Name */}
                <div>
                  <label
                    htmlFor="contact-lastName"
                    className={labelClass}
                  >
                    Last name <span className="text-red-600">*</span>
                  </label>

                  <input
                    id="contact-lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    placeholder="Your last name"
                    value={form.lastName}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className={labelClass}
                  >
                    Email address <span className="text-red-600">*</span>
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className={labelClass}
                  >
                    Phone number <span className="text-red-600">*</span>
                  </label>

                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder="10-digit phone number"
                    value={form.phone}
                    onChange={handleChange}
                    maxLength={10}
                    pattern="[0-9]{10}"
                    title="Enter a 10-digit phone number"
                    className={inputClass}
                    required
                  />
                </div>

                {/* Service */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-topic"
                    className={labelClass}
                  >
                    What are you interested in?
                  </label>

                  <select
                    id="contact-topic"
                    name="topic"
                    value={form.topic}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">
                      Select a service or topic
                    </option>

                    {serviceOptions.map((service) => {
                      const serviceName =
                        service.name ||
                        service.title ||
                        service.serviceName;

                      const serviceId =
                        service._id ||
                        service.id ||
                        service.slug ||
                        serviceName;

                      if (!serviceName) return null;

                      return (
                        <option key={serviceId} value={serviceName}>
                          {serviceName}
                        </option>
                      );
                    })}

                    <option value="Study in Japan">
                      Study in Japan
                    </option>
                    <option value="Japanese Language">
                      Japanese Language
                    </option>
                    <option value="Application Guidance">
                      Application Guidance
                    </option>
                    <option value="Other">
                      Other enquiry
                    </option>
                  </select>
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className={labelClass}
                  >
                    Your message <span className="text-red-600">*</span>
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell us about your plans or questions..."
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    className={`${inputClass} resize-y`}
                    required
                  />
                </div>
              </div>

              {/* Submit */}
              <div className="mt-7 flex flex-col gap-4 border-t border-gray-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <small className="max-w-xs leading-5 text-gray-500">
                  Your information will only be used to respond
                  to your enquiry.
                </small>

                <button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-red-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {contactMutation.isPending
                    ? 'Sending message...'
                    : 'Send message'}

                  {!contactMutation.isPending && (
                    <ContactIcon name="arrow" size={18} />
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel>Find our office</SectionLabel>

              <h2 className="text-3xl font-bold text-gray-900">
                Visit us in Pokhara
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Newroad-9, Pokhara, Kaski, Nepal
              </p>
            </div>

            <a
              href="https://maps.google.com/?q=Newroad-9+Pokhara+Kaski+Nepal"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-red-700 transition hover:text-red-800"
            >
              Get directions
              <ContactIcon name="arrow" size={17} />
            </a>
          </div>

          <div className="h-[350px] overflow-hidden rounded-lg border border-gray-200 md:h-[420px]">
            <iframe
              title="Ohayo Educational Institute location in Pokhara"
              src="https://maps.google.com/maps?q=Newroad-9%2C%20Pokhara%2C%20Kaski%2C%20Nepal&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

    </main>
  );
}
