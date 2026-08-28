import { describe, it, expect, beforeEach } from "vitest";
import { LinkedInService } from "../src/services/linkedinService.js";

describe("LinkedIn Intelligence MCP Server Suite", () => {
  let service: LinkedInService;

  beforeEach(() => {
    service = new LinkedInService();
  });

  it("1. Should return normalized static profile intelligence", async () => {
    const intel = await service.getProfileIntelligence("john-smith");
    expect(intel.name).toBe("John Smith");
    expect(intel.business_type).toBe("PPC & Lead-Gen Agency");
    expect(intel.potential_icp_match).toBe(true);
    expect(intel.specialties).toContain("Google Ads");
  });

  it("2. Should perform deep 15-dimension analysis on a post", async () => {
    const posts = await service.dataAdapter.getPosts("john-smith");
    const targetPost = posts.find((p) => p.content.includes("discrepanc")) || posts[0];
    const analysis = service.postAnalyzer.analyzePost(targetPost);

    expect(analysis.post_id).toBe(targetPost.id);
    expect(analysis.topic).toBe("Conversion Tracking & Measurement");
    expect(analysis.tools_mentioned).toContain("GA4");
    expect(analysis.sentiment).toBe("Critical");
    expect(analysis.commercial_intent).toBe("Medium");
  });

  it("3. Should extract topics and frequency counts", async () => {
    const activities = await service.dataAdapter.getActivities("john-smith");
    const topics = service.topicAnalyzer.extractTopics(activities);

    expect(topics.length).toBeGreaterThan(0);
    expect(topics.some((t) => t.topic === "Conversion Tracking")).toBe(true);
    expect(topics.some((t) => t.topic === "Google Ads")).toBe(true);
  });

  it("4. Should detect business signals (growth, marketing, tracking)", async () => {
    const signals = await service.getSignals("john-smith", "all");
    expect(signals.length).toBeGreaterThan(0);

    const trackingSignal = signals.find((s) => s.category === "tracking" && s.signal_type.includes("Discrepancy"));
    expect(trackingSignal).toBeDefined();
    expect(trackingSignal?.signal_type).toContain("Discrepancy");

    const growthSignal = signals.find((s) => s.category === "growth" && s.signal_type === "Hiring Specialist");
    expect(growthSignal).toBeDefined();
    expect(growthSignal?.signal_type).toBe("Hiring Specialist");
  });

  it("5. Should detect technical tracking opportunities", async () => {
    const opps = await service.getOpportunities("john-smith");
    expect(opps.length).toBeGreaterThan(0);
    expect(opps.some((o) => o.category === "GA4")).toBe(true);
    expect(opps.some((o) => o.category === "Google Ads Offline Conversions")).toBe(true);
  });

  it("6. Should evaluate prospect match against ICP rules", async () => {
    const prospectFit = await service.getProspectFit("john-smith");
    expect(prospectFit.fit).toBe("strong");
    expect(prospectFit.confidence).toBeGreaterThanOrEqual(0.8);
    expect(prospectFit.reasons.length).toBeGreaterThan(0);
  });

  it("7. Should build chronological activity timeline", async () => {
    const activities = await service.dataAdapter.getActivities("john-smith");
    const timeline = service.timelineBuilder.buildTimeline(activities);

    expect(timeline.length).toBe(activities.length);
    expect(timeline[0].date).toBeDefined();
    expect(timeline[0].type).toBeDefined();
  });

  it("8. Should run high-level researchProfile orchestrator report", async () => {
    const report = await service.researchProfile("john-smith", "2026-07-01", "2026-08-31");

    expect(report.profile_overview.name).toBe("John Smith");
    expect(report.recent_activity_summary.total_items).toBe(6);
    expect(report.main_topics.length).toBeGreaterThan(0);
    expect(report.tracking_opportunities.length).toBeGreaterThan(0);
    expect(report.prospect_fit.fit).toBe("strong");
    expect(report.best_conversation_angle).toBeDefined();
  });
});
