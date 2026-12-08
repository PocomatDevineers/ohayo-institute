
const STATS = [
  {
    value: '10+',
    label: 'Years of Experience',
  },
  {
    value: '200+',
    label: 'Students Guided',
  },
  {
    value: '10+',
    label: 'Partner Institutes',
  },
  {
    value: 'JLPT',
    label: 'Japanese Language Support',
  },
];

export default function Stats() {
  return (
    <section className="border-y border-border bg-white" id="stats">
      <div className="container py-10">
        <ul className="grid grid-cols-2 divide-x divide-y divide-border sm:grid-cols-4 sm:divide-y-0">
          {STATS.map((stat) => (
            <li
              key={stat.label}
              className="flex flex-col items-center justify-center px-3 py-5 text-center sm:px-5"
            >
              <p className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                {stat.value}
              </p>

              <p className="mt-2 text-xs font-medium leading-5 text-muted sm:text-sm">
                {stat.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
