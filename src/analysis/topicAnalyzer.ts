import { ActivityItem } from "../models/types.js";

export class TopicAnalyzer {
  /**
   * Extracts topic frequency matrix from activity items.
   */
  public extractTopics(activities: ActivityItem[]): Array<{ topic: string; mentions: number }> {
    const counts: Record<string, number> = {
      "Google Ads": 0,
      "Lead Generation": 0,
      "Conversion Tracking": 0,
      "GA4 & GTM": 0,
      "Agency Growth": 0,
      "Hiring & Recruitment": 0,
      "Meta CAPI & Server-Side": 0,
    };

    activities.forEach((act) => {
      const text = act.content.toLowerCase();
      if (text.includes("google ads") || text.includes("ppc")) counts["Google Ads"]++;
      if (text.includes("lead") || text.includes("crm")) counts["Lead Generation"]++;
      if (text.includes("tracking") || text.includes("discrepanc") || text.includes("conversion")) counts["Conversion Tracking"]++;
      if (text.includes("ga4") || text.includes("gtm")) counts["GA4 & GTM"]++;
      if (text.includes("scaling") || text.includes("client") || text.includes("agency")) counts["Agency Growth"]++;
      if (text.includes("hiring") || text.includes("join") || text.includes("specialist")) counts["Hiring & Recruitment"]++;
      if (text.includes("server-side") || text.includes("capi")) counts["Meta CAPI & Server-Side"]++;
    });

    return Object.entries(counts)
      .map(([topic, mentions]) => ({ topic, mentions }))
      .filter((item) => item.mentions > 0)
      .sort((a, b) => b.mentions - a.mentions);
  }
}
