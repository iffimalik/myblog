import { dealStages, liveDeals } from '@/lib/platformData';

export default function DealsPage() {
  return (
    <section className="section">
      <span className="tag">Deal lifecycle</span>
      <h1>Orchestrated deal pipeline</h1>
      <p>
        Centralize collaboration across customers and vendors with milestone-based governance. Every action is logged
        with timestamps, attachments and approvers for compliance readiness.
      </p>

      <h2>Lifecycle stages</h2>
      <div className="grid">
        {dealStages.map((stage) => (
          <article key={stage.stage} className="card">
            <h3>{stage.stage}</h3>
            <p>{stage.description}</p>
          </article>
        ))}
      </div>

      <h2>Live deals snapshot</h2>
      <div className="table">
        <div className="table-header">
          <span>ID</span>
          <span>Product</span>
          <span>Quantity</span>
          <span>Deposit</span>
          <span>Vendor</span>
          <span>Status</span>
          <span>Next milestone</span>
        </div>
        {liveDeals.map((deal) => (
          <div key={deal.id} className="table-row">
            <span>{deal.id}</span>
            <span>{deal.product}</span>
            <span>{deal.quantity}</span>
            <span>{deal.deposit}%</span>
            <span>{deal.vendor}</span>
            <span>{deal.status}</span>
            <span>{deal.nextMilestone}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
