import { ActivityItem, BusinessSignal, SignalCategory } from "../models/types.js";

export class SignalDetector {
  /**
   * Scans activity items for growth, marketing, and technical tracking signals.
   */
  public detectSignals(activities: ActivityItem[], filterCategory: "all" | SignalCategory = "all"): BusinessSignal[] {
    const signals: BusinessSignal[] = [];

    activities.forEach((act) => {
      const text = act.content.toLowerCase();
      const date = act.created_at.substring(0, 10);

      // 1. Growth Signals
      if (text.includes("hiring") || text.includes("specialist")) {
        signals.push({
          category: "growth",
          signal_type: "Hiring Specialist",
          description: "Hiring Senior PPC & Conversion Tracking Specialist to expand agency capacity.",
          detected_at: date,
          source_content: act.content,
          confidence: 0.95,
        });
      }
      if (text.includes("partner with a new") || text.includes("new e-commerce client")) {
        signals.push({
          category: "growth",
          signal_type: "New Client Onboarded",
          description: "Onboarded new e-commerce PPC client.",
          detected_at: date,
          source_content: act.content,
          confidence: 0.9,
        });
      }

      // 2. Marketing Signals
      if (text.includes("new landing page") || text.includes("funnel")) {
        signals.push({
          category: "marketing",
          signal_type: "New Landing Page / Funnel",
          description: "Launched new lead generation funnel and landing pages.",
          detected_at: date,
          source_content: act.content,
          confidence: 0.88,
        });
      }
      if (text.includes("crm")) {
        signals.push({
          category: "marketing",
          signal_type: "CRM Integration",
          description: "Implementing CRM data feeds for lead tracking.",
          detected_at: date,
          source_content: act.content,
          confidence: 0.85,
        });
      }

      // 3. Technical Tracking Signals
      if (text.includes("discrepanc") || text.includes("bad data")) {
        signals.push({
          category: "tracking",
          signal_type: "GA4 / Google Ads Discrepancy",
          description: "Discussing conversion tracking discrepancies costing thousands in ad spend.",
          detected_at: date,
          source_content: act.content,
          confidence: 0.96,
        });
      }
      if (text.includes("offline conversion") || text.includes("junk leads")) {
        signals.push({
          category: "tracking",
          signal_type: "Offline Conversion Import Needs",
          description: "Identified need for offline conversion imports to feed CRM lead quality into Google Ads.",
          detected_at: date,
          source_content: act.content,
          confidence: 0.92,
        });
      }
      if (text.includes("server-side") || text.includes("capi")) {
        signals.push({
          category: "tracking",
          signal_type: "Server-Side GTM & Meta CAPI",
          description: "Testing server-side tracking setup for Meta CAPI and lead forms.",
          detected_at: date,
          source_content: act.content,
          confidence: 0.91,
        });
      }
    });

    if (filterCategory === "all") return signals;
    return signals.filter((s) => s.category === filterCategory);
  }
}
