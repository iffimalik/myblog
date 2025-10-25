const campaigns = [
  {
    title: 'Seasonal Harvest Spotlight',
    detail: 'Launch storytelling landing pages for premium harvests with vendor interviews and terroir education.'
  },
  {
    title: 'Buyer Activation',
    detail: 'Automated email and WhatsApp flows to nurture leads that request samples or abandon negotiations.'
  },
  {
    title: 'Vendor Enablement',
    detail: 'Workshops and playbooks that guide suppliers on photography, certifications and compliance readiness.'
  }
];

export default function MarketingPage() {
  return (
    <section className="section">
      <span className="tag">Marketing</span>
      <h1>Marketing launchpad</h1>
      <p>
        Equip marketing teams to drive demand generation, content excellence and community engagement across the
        marketplace.
      </p>
      <div className="grid">
        {campaigns.map((campaign) => (
          <article key={campaign.title} className="card">
            <h3>{campaign.title}</h3>
            <p>{campaign.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
