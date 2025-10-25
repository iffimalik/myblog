import Link from 'next/link';

const departments = [
  {
    title: 'Finance & Escrow',
    description:
      'Oversee milestone payments, reconcile vendor invoices, manage dispute resolution and maintain audit trails.',
    link: '/finance'
  },
  {
    title: 'Operations Control Tower',
    description:
      'Monitor production, logistics and delivery checkpoints with automated alerts to keep every deal on schedule.',
    link: '/operations'
  },
  {
    title: 'Marketing Intelligence',
    description:
      'Coordinate campaigns, product storytelling and vendor spotlights to attract new buyers and suppliers.',
    link: '/marketing'
  }
];

export default function AdminPage() {
  return (
    <section className="section">
      <span className="tag">Super admin</span>
      <h1>Administrative control centre</h1>
      <p>
        Super admins orchestrate the entire platform: permissions, compliance, SLAs and strategic insights spanning
        finance, operations and marketing.
      </p>
      <div className="grid grid-columns-3">
        {departments.map((dept) => (
          <article key={dept.title} className="card">
            <h3>{dept.title}</h3>
            <p>{dept.description}</p>
            <Link href={dept.link} className="button">
              Manage
            </Link>
          </article>
        ))}
      </div>
      <Link href="/deals" className="button">
        View deal governance
      </Link>
    </section>
  );
}
