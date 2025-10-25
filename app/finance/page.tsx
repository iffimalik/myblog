const financeCapabilities = [
  'Automated invoice and milestone reconciliation with exportable ledgers.',
  'Configurable deposit percentages and escrow release rules per product line.',
  'Real-time cashflow dashboards tracking receivables, payables and vendor balances.',
  'Dispute management workflows with evidence capture and decision logs.'
];

export default function FinancePage() {
  return (
    <section className="section">
      <span className="tag">Finance</span>
      <h1>Finance & escrow hub</h1>
      <p>
        Provide finance teams with granular control over escrow accounts, payment schedules and audit-ready reporting to
        protect both customers and vendors.
      </p>
      <ul className="list">
        {financeCapabilities.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
