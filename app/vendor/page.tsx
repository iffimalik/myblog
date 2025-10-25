import Link from 'next/link';
import { vendorToolkit } from '@/lib/platformData';

export default function VendorPage() {
  return (
    <section className="section">
      <span className="tag">Vendor enablement</span>
      <h1>Vendor growth studio</h1>
      <p>
        Equip suppliers with a digital-first toolkit to showcase provenance, manage negotiations and orchestrate the
        final mile for every accepted deal.
      </p>
      <div className="grid grid-columns-3">
        {vendorToolkit.map((tool) => (
          <article key={tool.title} className="card">
            <h3>{tool.title}</h3>
            <p>{tool.description}</p>
          </article>
        ))}
      </div>
      <Link href="/admin" className="button">
        Review compliance centre
      </Link>
    </section>
  );
}
