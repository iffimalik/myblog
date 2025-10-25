export type DealStage = {
  stage: string;
  description: string;
};

export const dealStages: DealStage[] = [
  {
    stage: 'Need Raised',
    description:
      'Customer submits product requirements specifying quantity, delivery dates, QA thresholds and optional imagery.'
  },
  {
    stage: 'Vendor Offers',
    description:
      'Qualified vendors respond with proposals including tiered pricing, sample media and logistics assumptions.'
  },
  {
    stage: 'Negotiation & Approval',
    description:
      'Stakeholders collaborate on clarifications. Customer awards the deal and signs digital agreements.'
  },
  {
    stage: 'Milestone Deposit',
    description:
      'Platform collects the 5-10% upfront payment to secure inventory and trigger operations workflows.'
  },
  {
    stage: 'Fulfillment & Delivery',
    description:
      'Vendor executes production, shipping and proof-of-delivery tracking with operational oversight.'
  },
  {
    stage: 'Final Settlement',
    description:
      'Customer releases remaining payment through the platform or directly on delivery while ledger updates complete.'
  }
];

export type Highlight = {
  title: string;
  description: string;
  link: string;
};

export const platformHighlights: Highlight[] = [
  {
    title: 'Unified Deal Flow',
    description:
      'Customers raise sourcing needs that seamlessly flow to vendor quoting, negotiation, approvals and fulfillment.',
    link: '/deals'
  },
  {
    title: 'Operational Oversight',
    description:
      'Operations, finance and marketing teams collaborate with rich dashboards and workflows to keep every deal on track.',
    link: '/operations'
  },
  {
    title: 'Vendor Trust Layer',
    description:
      'Vendors showcase catalogues, certifications and media to win the trust of buyers around the world.',
    link: '/vendor'
  }
];

export type ToolkitItem = {
  title: string;
  description: string;
};

export const vendorToolkit: ToolkitItem[] = [
  {
    title: 'Offer builder',
    description:
      'Respond to buyer briefs with pricing tiers, logistics commitments, QA certifications and curated media galleries.'
  },
  {
    title: 'Sample tracking',
    description:
      'Coordinate dispatch of sample batches, capture courier data and receive buyer feedback before final confirmation.'
  },
  {
    title: 'Fulfillment console',
    description:
      'Unlock manufacturing, packing and delivery checklists only after deposits clear, ensuring cash flow protection.'
  }
];

export type DealSummary = {
  id: string;
  product: string;
  quantity: string;
  deposit: number;
  vendor: string;
  status: 'Deposit pending' | 'In production' | 'Out for delivery' | 'Completed';
  nextMilestone: string;
};

export const liveDeals: DealSummary[] = [
  {
    id: 'DL-2024-031',
    product: 'Ajwa Dates & Sidr Honey bundle',
    quantity: '100kg dates · 100kg honey',
    deposit: 10,
    vendor: 'Al Medina Organics',
    status: 'In production',
    nextMilestone: 'Cold-chain pickup scheduled 22 May'
  },
  {
    id: 'DL-2024-029',
    product: 'Mazafati Dates',
    quantity: '200kg',
    deposit: 8,
    vendor: 'Persia Harvest Co.',
    status: 'Deposit pending',
    nextMilestone: 'Awaiting QA sample approval'
  },
  {
    id: 'DL-2024-024',
    product: 'Wildflower Honey',
    quantity: '150kg',
    deposit: 5,
    vendor: 'Sahara Apiaries',
    status: 'Out for delivery',
    nextMilestone: 'Final payment due upon delivery on 18 May'
  }
];
