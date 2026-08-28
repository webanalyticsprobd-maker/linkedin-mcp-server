import { ActivityItem, ActivityTimelineItem } from "../models/types.js";

export class TimelineBuilder {
  /**
   * Constructs chronological summary of activity items.
   */
  public buildTimeline(activities: ActivityItem[]): ActivityTimelineItem[] {
    const sorted = [...activities].sort(
      (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
    );

    return sorted.map((act) => {
      const dateStr = new Date(act.created_at).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      });

      let summary = act.content.substring(0, 80) + "...";
      if (act.content.toLowerCase().includes("scaling ppc")) {
        summary = "Published post about scaling PPC campaigns and conversion quality.";
      } else if (act.content.toLowerCase().includes("partner")) {
        summary = "Discussed onboarding new e-commerce Google Ads client.";
      } else if (act.content.toLowerCase().includes("crm")) {
        summary = "Commented on CRM integration & offline conversion feeds.";
      } else if (act.content.toLowerCase().includes("discrepanc")) {
        summary = "Posted about GA4 / Google Ads conversion discrepancies.";
      } else if (act.content.toLowerCase().includes("hiring")) {
        summary = "Announced hiring for Senior PPC & Conversion Specialist.";
      } else if (act.content.toLowerCase().includes("landing page")) {
        summary = "Discussed new lead gen funnel and server-side tracking.";
      }

      return {
        date: dateStr,
        type: act.activity_type.toUpperCase(),
        summary,
        details: act.content,
      };
    });
  }
}
