import { LinkedInService } from "../../services/linkedinService.js";
import {
  getRecentActivitySchema,
  analyzeRecentActivitySchema,
  buildActivityTimelineSchema,
  compareActivityPeriodsSchema,
} from "../../schemas/toolSchemas.js";

export function registerActivityTools(server: any, service: LinkedInService) {
  // 1. linkedin_get_recent_activity
  server.tool(
    "linkedin_get_recent_activity",
    "Retrieves normalized activity items over a specified date range.",
    getRecentActivitySchema,
    async ({ profileId, from, to }: any) => {
      try {
        const activities = await service.dataAdapter.getActivities(profileId, from, to);
        return { content: [{ type: "text" as const, text: JSON.stringify({ count: activities.length, activities }, null, 2) }] };
      } catch (err: any) {
        return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
      }
    }
  );

  // 2. linkedin_analyze_recent_activity
  server.tool(
    "linkedin_analyze_recent_activity",
    "Analyzes date-range activity, identifies recurring topics, priority shifts, and business signals.",
    analyzeRecentActivitySchema,
    async ({ profileId, from, to }: any) => {
      try {
        const activities = await service.dataAdapter.getActivities(profileId, from, to);
        const topics = service.topicAnalyzer.extractTopics(activities);
        const signals = service.signalDetector.detectSignals(activities, "all");
        return { content: [{ type: "text" as const, text: JSON.stringify({ profileId, period: { from, to }, activityCount: activities.length, mainTopics: topics, signals }, null, 2) }] };
      } catch (err: any) {
        return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
      }
    }
  );

  // 3. linkedin_build_activity_timeline
  server.tool(
    "linkedin_build_activity_timeline",
    "Constructs a chronological activity timeline summary.",
    buildActivityTimelineSchema,
    async ({ profileId, from, to }: any) => {
      try {
        const activities = await service.dataAdapter.getActivities(profileId, from, to);
        const timeline = service.timelineBuilder.buildTimeline(activities);
        return { content: [{ type: "text" as const, text: JSON.stringify({ profileId, timeline_items: timeline.length, timeline }, null, 2) }] };
      } catch (err: any) {
        return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
      }
    }
  );

  // 4. linkedin_compare_activity_periods
  server.tool(
    "linkedin_compare_activity_periods",
    "Compares activity across two date periods (e.g. July vs. August) to identify strategy shifts, new topics, or disappearing themes.",
    compareActivityPeriodsSchema,
    async ({ profileId, period1From, period1To, period2From, period2To }: any) => {
      try {
        const result = await service.comparePeriods(profileId, period1From, period1To, period2From, period2To);
        return { content: [{ type: "text" as const, text: JSON.stringify(result, null, 2) }] };
      } catch (err: any) {
        return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
      }
    }
  );
}
