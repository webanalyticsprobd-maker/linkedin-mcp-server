import { ActivityItem, TrackingOpportunity } from "../models/types.js";

export class OpportunityDetector {
  public findOpportunities(activities: ActivityItem[]): TrackingOpportunity[] {
    const opportunities: TrackingOpportunity[] = [];

    activities.forEach((act, index) => {
      const text = act.content.toLowerCase();
      const date = act.created_at.substring(0, 10);

      if (text.includes("discrepanc") || text.includes("ga4")) {
        opportunities.push({
          id: `opp-${index + 1}`,
          title: "GA4 & Google Ads Conversion Deduplication & Audit",
          category: "GA4",
          priority: "high",
          evidence: [`Post from ${date} discusses conversion discrepancies between GA4 and Google Ads.`],
          problemHypothesis: "Google Ads may be double-counting conversions or experiencing attribution drift against GA4 metrics.",
          recommendedService: "GA4 / Google Ads Conversion Audit & GTM Deduplication Setup",
          verificationNeeded: ["Confirm GTM container access", "Check GA4 property configuration"],
          date_detected: date,
          confidence: 0.92,
        });
      }

      if (text.includes("junk leads") || text.includes("crm")) {
        opportunities.push({
          id: `opp-${index + 2}`,
          title: "Google Ads Offline Conversion Tracking (OCT)",
          category: "Google Ads Offline Conversions",
          priority: "high",
          evidence: [`Discussion from ${date} regarding CRM lead quality and Smart Bidding optimizing for raw leads.`],
          problemHypothesis: "Google Ads Smart Bidding algorithms are optimizing for un-qualified form fills rather than closed-won deals.",
          recommendedService: "Google Ads Offline Conversion Import (OCT) via Zapier/Make or Webhooks",
          verificationNeeded: ["Confirm CRM being used", "Check whether GCLID is captured"],
          date_detected: date,
          confidence: 0.89,
        });
      }

      if (text.includes("server-side") || text.includes("capi")) {
        opportunities.push({
          id: `opp-${index + 3}`,
          title: "Server-Side GTM & Meta CAPI Implementation",
          category: "Meta CAPI",
          priority: "medium",
          evidence: [`Activity on ${date} mentions testing server-side tracking and Meta CAPI.`],
          problemHypothesis: "Browser ad blockers and iOS 14+ restrictions are reducing Meta Ads conversion match rates.",
          recommendedService: "Server-Side GTM Container Provisioning & Meta CAPI Setup",
          verificationNeeded: ["Confirm cloud server-side infrastructure", "Verify Meta Pixel ID"],
          date_detected: date,
          confidence: 0.88,
        });
      }
    });

    return opportunities;
  }
}
