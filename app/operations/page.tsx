const opsMilestones = [
  {
    title: 'Production Kickoff',
    detail: 'Coordinate factory readiness checklists aligned with product specs and regulatory compliance.'
  },
  {
    title: 'Quality Assurance',
    detail: 'Capture lab reports, grading certificates and photo evidence mapped to each batch.'
  },
  {
    title: 'Logistics Tracking',
    detail: 'Integrate with shipping providers for live tracking, temperature monitoring and customs documentation.'
  },
  {
    title: 'Delivery Confirmation',
    detail: 'Collect digital proof-of-delivery and trigger automated notifications to finance for settlement release.'
  }
];

export default function OperationsPage() {
  return (
    <section className="section">
      <span className="tag">Operations</span>
      <h1>Operations command centre</h1>
      <p>
        Give operations teams end-to-end visibility on every committed order with proactive alerts and data-backed
        decision support.
      </p>
      <div className="grid">
        {opsMilestones.map((milestone) => (
          <article key={milestone.title} className="card">
            <h3>{milestone.title}</h3>
            <p>{milestone.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
