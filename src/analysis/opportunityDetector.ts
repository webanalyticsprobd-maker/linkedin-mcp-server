import { ActivityItem, TrackingOpportunity } from "../models/types.js";

export class OpportunityDetector {
  /**
   * Scans activity to discover specific tracking and analytics opportunities.
   */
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
          evidence: `Post from ${date} discusses conversion discrepancies between GA4 and Google Ads.`,
          potential_problem: "Google Ads may be double-counting conversions or experiencing attribution drift against GA4 metrics.",
          potential_service: "GA4 / Google Ads Conversion Audit & GTM Deduplication Setup",
          date_detected: date,
        });
      }

      if (text.includes("junk leads") || text.includes("crm")) {
        opportunities.push({
          id: `opp-${index + 2}`,
          title: "Google Ads Offline Conversion Tracking (OCT)",
          category: "Google Ads Offline Conversions",
          evidence: `Discussion from ${date} regarding CRM lead quality and Smart Bidding optimizing for raw leads.`,
          potential_problem: "Google Ads Smart Bidding algorithms are optimizing for un-qualified form fills rather than closed-won deals.",
          potential_service: "Google Ads Offline Conversion Import (OCT) via Zapier/Make or Webhooks",
          date_detected: date,
        });
      }

      if (text.includes("server-side") || text.includes("capi")) {
        opportunities.push({
          id: `opp-${index + 3}`,
          title: "Server-Side GTM & Meta CAPI Implementation",
          category: "Meta CAPI",
          evidence: `Activity on ${date} mentions testing server-side tracking and Meta CAPI.`,
          potential_problem: "Browser ad blockers and iOS 14+ restrictions are reducing Meta Ads conversion match rates.",
          potential_service: "Server-Side GTM Container Provisioning & Meta CAPI Setup",
          date_detected: date,
        });
      }
    });

    return opportunities;
  }
}
