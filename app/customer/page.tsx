import Link from 'next/link';

const steps = [
  {
    title: 'Discover products',
    details:
      'Browse curated product catalogues filtered by grade, origin, certifications and vendor reliability scores.'
  },
  {
    title: 'Raise sourcing brief',
    details:
      'Specify demand quantities, delivery timelines, quality tolerances and attach inspiration media to brief vendors.'
  },
  {
    title: 'Review offers',
    details:
      'Receive structured proposals with pricing, logistics plans and sample imagery. Collaborate with internal teams before accepting.'
  },
  {
    title: 'Commit & pay deposit',
    details:
      'Approve the winning offer, sign digital terms and pay the configurable 5-10% milestone to kickstart fulfillment.'
  }
];

export default function CustomerPage() {
  return (
    <section className="section">
      <span className="tag">Customer workspace</span>
      <h1>Customer sourcing cockpit</h1>
      <p>
        Empower buyers with a structured workflow to request premium dates, honey and other speciality produce. Each
        step ensures quality assurance, transparent communication and auditable commitments.
      </p>
      <ol className="list">
        {steps.map((step) => (
          <li key={step.title}>
            <strong>{step.title}:</strong> {step.details}
          </li>
        ))}
      </ol>
      <Link href="/deals" className="button">
        Track live deals
      </Link>
    </section>
  );
}
