export const DEFAULT_LEAD_SCORING_WEIGHTS = {
  icpFit: 30,
  serviceRelevance: 20,
  decisionMakerAuthority: 15,
  recentActivity: 10,
  buyingSignals: 15,
  serviceOpportunity: 10,
};

export const TRACKING_SIGNAL_KEYWORDS = [
  "conversion tracking",
  "tracking issue",
  "conversion discrepancy",
  "attribution",
  "lead quality",
  "qualified leads",
  "ga4",
  "google analytics",
  "google tag manager",
  "gtm",
  "google ads conversions",
  "enhanced conversions",
  "offline conversions",
  "gclid",
  "crm attribution",
  "hubspot",
  "salesforce",
  "gohighlevel",
  "server-side tracking",
  "sgtm",
  "meta pixel",
  "conversions api",
  "capi",
  "call tracking",
  "callrail",
  "consent mode",
  "cookie consent",
  "first-party data",
  "reporting discrepancy",
  "cross-domain tracking"
];

export const DEFAULT_TARGET_ICP = {
  id: "ppc-agency-tracking",
  name: "PPC Agency Conversion Tracking ICP",
  businessTypes: [
    "PPC Agency",
    "Paid Media Agency",
    "Lead Generation Agency",
    "Performance Marketing Agency"
  ],
  decisionMakerTitles: [
    "Founder",
    "Co-Founder",
    "Owner",
    "CEO",
    "Managing Director",
    "Head of Paid Media",
    "PPC Director",
    "Paid Search Director",
    "Performance Marketing Director"
  ],
  services: [
    "Google Ads",
    "Meta Ads",
    "PPC",
    "Paid Search",
    "Lead Generation",
    "Performance Marketing"
  ],
  companySizes: ["2-10", "11-50", "51-200"],
  desiredSignals: [
    "conversion tracking",
    "lead quality",
    "attribution",
    "ga4",
    "gtm",
    "crm",
    "offline conversion",
    "server-side tracking",
    "meta capi"
  ]
};
