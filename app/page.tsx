import Link from 'next/link';
import { platformHighlights } from '@/lib/platformData';

export default function HomePage() {
  return (
    <div className="grid grid-columns-3">
      <section className="section">
        <span className="tag">End-to-end marketplace</span>
        <h1>Deal Maker HQ</h1>
        <p>
          Build a vertically integrated marketplace for speciality products like dates and honey. Bring customers,
          vendors, operations, finance and marketing under one digital roof with transparent deal stages, escrow-like
          milestone payments and compliance-ready auditing.
        </p>
        <Link href="/customer" className="button">
          Explore the customer journey
        </Link>
      </section>

      {platformHighlights.map((item) => (
        <section key={item.title} className="section card">
          <h2>{item.title}</h2>
          <p>{item.description}</p>
          <Link href={item.link} className="button">
            View module
          </Link>
        </section>
      ))}
    </div>
  );
}
